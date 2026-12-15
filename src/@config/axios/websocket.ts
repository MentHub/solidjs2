const CONFIG = {
  WS_URL: import.meta.env.VITE_WS_URL as string,
  RESEND_INTERVAL_MS: 2000,
  PING_INTERVAL_MS: 5000,
  PONG_TIMEOUT_MS: 15000,
  ACK_TIMEOUT_MS: 8000,
  BACKOFF_MIN: 1000,
  BACKOFF_MAX: 30000,
};

/**
 * WebSocket transport layer.
 *
 * Features:
 * - Automatic reconnect with exponential backoff.
 * - Immediate reconnect support (network changes, app foreground).
 * - Multiple concurrent sockets allowed during reconnect races.
 * - Automatically selects the healthiest connection.
 * - Session isolation prevents stale sockets after restart/login change.
 * - Reliable message delivery via ACK + retransmission.
 * - At-least-once delivery (server must deduplicate by message id).
 * - Any inbound message marks a connection as healthy.
 *
 * Reliable messages:
 * - Must contain payload._id.
 * - Queued until server responds with:
 *   { "_ack": "<message-id>" }
 * - Retransmitted every ACK_TIMEOUT_MS until ACK or expiry.
 *
 * Server requirements:
 * - Reply to pings with { type: 'pong' } (recommended).
 * - Send ACKs for reliable messages.
 * - Deduplicate messages by id.
 *
 * This layer only manages WebSocket transport and contains
 * no authentication, business logic, WebRTC, or call handling.
 */

type Connection = {
  id: string;
  sessionId: string;
  ws: WebSocket;
  createdAt: number;
  lastReceiveAt: number;
};
type PendingMessage = {
  payload: any;
  sentAt: number;
  expire: number;
  attempts: number;
};
type PendingRequest = { handle: (data: any) => void; timeout: number };

export const socket = {
  status: { connected: false, reconnecting: false },
  _on: false,
  _sessionId: '',
  _connections: [] as Connection[],
  _activeConnection: undefined as Connection | undefined,
  _pendingMessages: new Map<string, PendingMessage>(),
  _pendingRequests: new Map<string, PendingRequest>(),
  _resendTimer: undefined as number | undefined,
  _heartbeatTimer: undefined as number | undefined,
  _reconnectTimer: undefined as number | undefined,
  _reconnectAttempts: 0,
  /**
   * Server-pushed messages (not pongs, ACKs or answers to a request). Set by
   * the app (`@app/utils/messageHandler/websocketMessageHandler`), so this
   * transport stays project-agnostic.
   */
  onMessage: undefined as ((msg: any) => void) | undefined,

  start() {
    if (this._on) return;

    this._on = true;
    this._sessionId = crypto.randomUUID();

    this._createConnection('start');
    this._startHeartbeat();
    this._startResendLoop();
  },
  stop() {
    if (!this._on) return;

    this._on = false;
    this._sessionId = '';

    this._clearReconnect();
    this._stopHeartbeat();
    this._stopResendLoop();

    for (const c of this._connections) {
      // still connecting: closing it now makes the browser log "closed before
      // the connection is established"; its onopen closes it (stale session)
      if (c.ws.readyState === WebSocket.CONNECTING) continue;
      try {
        c.ws.close();
      } catch {}
    }

    this._connections = [];
    this._activeConnection = undefined;
    this.status.connected = false;
    this.status.reconnecting = false;
  },
  reconnect(reason: string, opts?: { immediate?: boolean }) {
    if (!this._on) return;

    this.status.reconnecting = true;

    const run = () => {
      this._createConnection(reason);
      this._reconnectAttempts++;
    };

    if (opts?.immediate) {
      this._clearReconnect();
      run();
      return;
    }

    if (this._reconnectTimer) return;

    const delay = this._getBackoff();

    this._reconnectTimer = window.setTimeout(() => {
      this._reconnectTimer = undefined;
      run();
    }, delay);
  },
  changeUser() {
    this._pendingMessages.clear();

    if (this._on) {
      this.stop();
      this.start();
    }
  },

  _createConnection(_reason: string) {
    const ws = new WebSocket(CONFIG.WS_URL);

    const conn: Connection = {
      id: crypto.randomUUID(),
      sessionId: this._sessionId,
      ws,
      createdAt: Date.now(),
      lastReceiveAt: 0,
    };

    this._connections.push(conn);

    ws.onopen = () => {
      if (!this._on || conn.sessionId !== this._sessionId) {
        ws.close();
        return;
      }

      this._checkConnection(conn);
      this._reconnectAttempts = 0;
      this._clearReconnect();
      this._flushPending();
    };

    ws.onmessage = (event) => {
      let msg: any;

      try {
        msg = JSON.parse(event.data);
      } catch {
        return;
      }

      this._checkConnection(conn);

      if (msg.type === 'pong') return;

      if (msg._ack) {
        this._pendingMessages.delete(msg._ack);
        return;
      }

      if (msg._id) {
        const pending = this._pendingRequests.get(msg._id);
        if (pending) {
          pending.handle(msg);
          clearTimeout(pending.timeout);
          this._pendingRequests.delete(msg._id);
        }
        return;
      }

      this.onMessage?.(msg);
    };

    ws.onclose = () => {
      if (!this._on) return;

      this._connections = this._connections.filter((c) => c.id !== conn.id);

      if (conn.sessionId === this._sessionId) this._checkConnection();
    };

    ws.onerror = () => {
      // handled by onclose
    };
  },
  _checkConnection(active?: Connection) {
    const now = Date.now();
    if (
      active &&
      active.ws.readyState === WebSocket.OPEN &&
      active.sessionId === this._sessionId
    ) {
      this._activeConnection = active;
      active.lastReceiveAt = now;
    } else {
      const healthy = this._connections
        .filter(
          (c) =>
            c.ws.readyState === WebSocket.OPEN &&
            now - c.lastReceiveAt < CONFIG.PONG_TIMEOUT_MS &&
            c.sessionId === this._sessionId
        )
        .sort((a, b) => b.lastReceiveAt - a.lastReceiveAt);

      if (healthy.length) {
        this._activeConnection = healthy[0];
      } else {
        this._activeConnection = undefined;
      }
    }

    if (this._activeConnection) {
      if (this._connections.length > 1) {
        for (const c of this._connections) {
          if (c.id !== this._activeConnection.id) {
            try {
              c.ws.close();
            } catch {}
          }
        }
      }
      this.status.connected = true;
      this.status.reconnecting = false;
    } else {
      this.reconnect('no-healthy-connection');
      this.status.reconnecting = true;
      if (!this._connections.length) this.status.connected = false;
    }
  },
  _getBackoff() {
    const exp = CONFIG.BACKOFF_MIN * 2 ** this._reconnectAttempts;
    const jitter = Math.random() * 0.3 * exp;
    return Math.min(exp + jitter, CONFIG.BACKOFF_MAX);
  },

  send(payload: any, expire = 0, handle?: (data: any) => void) {
    if (!this._on) return;

    const now = Date.now();
    const queue = expire > now;

    if (queue) {
      if (!payload._id) {
        // eslint-disable-next-line no-console
        console.warn('[WS] _id is required for a queued message', payload);
        return;
      }
      if (handle) {
        const timeout = window.setTimeout(() => {
          // handle.error - connection error
          this._pendingRequests.delete(payload._id);
        }, expire - now + 120_000);
        this._pendingRequests.set(payload._id, { handle, timeout });
      }

      this._queueMessage(payload, expire);
      this._flushPending();
      return;
    }

    const conn = this._activeConnection;
    if (!conn || conn.ws.readyState !== WebSocket.OPEN) return;

    conn.ws.send(JSON.stringify(payload));
  },
  _queueMessage(payload: any, expire: number) {
    this._pendingMessages.set(payload._id, {
      payload,
      sentAt: 0,
      expire,
      attempts: 0,
    });
  },
  _flushPending() {
    const conn = this._activeConnection;

    if (!conn || conn.ws.readyState !== WebSocket.OPEN) return;

    for (const [id, msg] of this._pendingMessages.entries()) {
      const now = Date.now();

      if (msg.expire < now) {
        this._pendingMessages.delete(id);
        continue;
      }

      if (now - msg.sentAt > CONFIG.ACK_TIMEOUT_MS) {
        msg.sentAt = now;
        msg.attempts++;
        conn.ws.send(JSON.stringify(msg.payload));
      }
    }
  },
  _startResendLoop() {
    this._stopResendLoop();

    this._resendTimer = window.setInterval(
      () => this._flushPending(),
      CONFIG.RESEND_INTERVAL_MS
    );
  },
  _startHeartbeat() {
    this._stopHeartbeat();

    this._heartbeatTimer = window.setInterval(() => {
      for (const conn of this._connections) {
        if (conn.ws.readyState !== WebSocket.OPEN) continue;

        try {
          conn.ws.send(JSON.stringify({ type: 'ping', t: Date.now() }));
        } catch {}
      }

      this._checkConnection();
    }, CONFIG.PING_INTERVAL_MS);
  },

  _stopResendLoop() {
    if (this._resendTimer) {
      clearInterval(this._resendTimer);
      this._resendTimer = undefined;
    }
  },
  _stopHeartbeat() {
    if (this._heartbeatTimer) {
      clearInterval(this._heartbeatTimer);
      this._heartbeatTimer = undefined;
    }
  },
  _clearReconnect() {
    if (this._reconnectTimer) {
      clearTimeout(this._reconnectTimer);
      this._reconnectTimer = undefined;
    }
  },
};

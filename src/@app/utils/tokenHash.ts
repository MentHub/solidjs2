export const tokenHash = async (token: string) => {
  const monthKey = new Date().toISOString().substring(0, 7);
  const encoder = new TextEncoder();
  const data = encoder.encode(`${token}:${monthKey}`);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashBytes = new Uint8Array(hashBuffer.slice(0, 8)); // first 8 bytes (64 bits)

  // Base64URL encode
  const base64 = btoa(String.fromCharCode(...hashBytes))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

  return base64; // 11 chars
};

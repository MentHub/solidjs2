const k = {
  Dragging: 'dragging',
  Sortitem: 'sortitem',
  SortHandle: 'sorthandle',
  MoveStart: ['touchstart', 'mousedown'] as Array<keyof DocumentEventMap>,
  Moving: ['mousemove', 'touchmove'] as Array<keyof DocumentEventMap>,
  MoveEnd: ['mouseup', 'touchend'] as Array<keyof DocumentEventMap>,
};

const util = {
  getPageY: function (e: MouseEvent | TouchEvent): number {
    return 'touches' in e && e.touches.length
      ? e.touches[0].pageY
      : (e as MouseEvent).pageY;
  },
  bind: (
    target: EventTarget,
    events: Array<keyof DocumentEventMap>,
    fn: EventListener
  ) => {
    events.forEach((ev) => target.addEventListener(ev, fn, { passive: false }));
  },
  unbind: (
    target: EventTarget,
    events: Array<keyof DocumentEventMap>,
    fn: EventListener
  ) => {
    events.forEach((ev) => target.removeEventListener(ev, fn));
  },
  injectCss: function (css: string) {
    const _css = document.createElement('style');
    _css.textContent = css;
    document.head.appendChild(_css);
  },
};

const css = {
  isInjected: false,
  inject: function () {
    if (this.isInjected) return;

    util.injectCss(`
      .${k.Sortitem}{position:relative;}
      .${k.Sortitem} .${k.SortHandle}{cursor:move;user-select:none;touch-action:manipulation;}
      .${k.Sortitem}.${k.Dragging}{z-index:9999;opacity:.85;box-shadow:0 0 0.625em rgba(0,0,0,0.5);pointer-events:none;}
    `);

    this.isInjected = true;
  },
};

export interface VSortEndDetail {
  from: number;
  to: number;
}

export function createVSort(name: string, container: HTMLElement) {
  const state = {
    dragStartY: 0,
    dragDeltaY: 0,
    containerHeight: 0,
    containerTop: 0,
    elHeight: 0,
    elTop: 0,
    elBottom: 0,
    sortitemsMidpoints: [] as number[],
  };

  let el: HTMLElement | null = null;
  let items: HTMLElement[] = [];
  let startIndex = 0;
  let targetIndex = 0;

  const boundHandles = new Set<HTMLElement>();

  const fn = {
    bindHandles: () => {
      container
        .querySelectorAll<HTMLElement>(`.${k.SortHandle}.${name}`)
        .forEach((handle) => {
          if (boundHandles.has(handle)) return;
          boundHandles.add(handle);

          k.MoveStart.forEach((ev) =>
            handle.addEventListener(ev, fn.onStart, { passive: false })
          );
        });
    },
    destroy: () => {
      boundHandles.forEach((handle) => {
        k.MoveStart.forEach((ev) => handle.removeEventListener(ev, fn.onStart));
      });
      boundHandles.clear();
      el = null;
    },
    onStart: function (e: MouseEvent | TouchEvent) {
      e.preventDefault();

      state.dragStartY = util.getPageY(e);
      state.dragDeltaY = 0;

      el = (e.currentTarget as HTMLElement)?.closest(`.${k.Sortitem}`);
      if (!el) return;

      const parent = el.parentElement as HTMLElement;
      state.containerHeight = parent.scrollHeight;
      state.containerTop = (
        parent.firstElementChild as HTMLElement
      ).getBoundingClientRect().top;

      startIndex = Array.from(parent.children).indexOf(el);
      targetIndex = startIndex; // because it is a start
      state.elHeight = el.offsetHeight;
      state.elTop = el.getBoundingClientRect().top - state.containerTop;
      state.elBottom = state.elTop + state.elHeight;
      el.classList.add(k.Dragging);
      el.style.transition = '';

      items = Array.from(parent.children) as HTMLElement[];
      for (let i = 0; i < items.length; i++) {
        if (i === startIndex) continue;

        const rect = items[i].getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;

        state.sortitemsMidpoints[i] = centerY;
      }

      util.bind(document, k.Moving, fn.onMove);
      util.bind(document, k.MoveEnd, fn.onEnd);
    } as EventListener,
    onMove: ((e: MouseEvent | TouchEvent) => {
      if (!el) return;

      e.preventDefault();

      state.dragDeltaY = util.getPageY(e) - state.dragStartY;

      // clamp
      if (state.elTop + state.dragDeltaY < 0) state.dragDeltaY = -state.elTop;
      else if (state.elBottom + state.dragDeltaY > state.containerHeight)
        state.dragDeltaY = state.containerHeight - state.elBottom;

      el.style.transform = `translateY(${state.dragDeltaY}px)`;

      let newIndex = startIndex;

      if (state.dragDeltaY > 0) {
        for (let i = newIndex + 1; i < items.length; i++) {
          if (
            state.containerTop + state.elBottom + state.dragDeltaY >
            state.sortitemsMidpoints[i]
          ) {
            newIndex = i;
          }
        }
      } else {
        for (let i = newIndex - 1; i > -1; i--) {
          if (
            state.containerTop + state.elTop + state.dragDeltaY <
            state.sortitemsMidpoints[i]
          ) {
            newIndex = i;
          }
        }
      }

      if (newIndex !== targetIndex) {
        fn.transformSiblings(newIndex);
        targetIndex = newIndex;
      }
    }) as EventListener,
    transformSiblings: (to: number) => {
      items.forEach((item, i) => {
        if (item === el) return;

        if (i > startIndex && i <= to) {
          // dragging down
          item.style.transform = `translateY(${-state.elHeight}px)`;
        } else if (i < startIndex && i >= to) {
          // dragging up
          item.style.transform = `translateY(${state.elHeight}px)`;
        } else {
          item.style.transform = '';
        }
      });
    },
    onEnd: (() => {
      util.unbind(document, k.Moving, fn.onMove);
      util.unbind(document, k.MoveEnd, fn.onEnd);

      if (!el) return;

      el.classList.remove(k.Dragging);
      el.style.transition = 'transform 150ms ease-out';

      let translateBy = 0;
      if (targetIndex > startIndex) {
        translateBy =
          (targetIndex + 1 < items.length
            ? items[targetIndex + 1].getBoundingClientRect().top - 1
            : state.containerTop + state.containerHeight) -
          (state.containerTop + state.elBottom);
      } else if (targetIndex < startIndex) {
        translateBy =
          (targetIndex > 0
            ? items[targetIndex - 1].getBoundingClientRect().bottom + 1
            : state.containerTop) -
          (state.containerTop + state.elTop);
      }
      el.style.transform = `translateY(${translateBy}px)`;

      if (targetIndex !== startIndex) {
        setTimeout(() => {
          container.dispatchEvent(
            new CustomEvent<VSortEndDetail>('vsort:end', {
              detail: { from: startIndex, to: targetIndex },
            })
          );
        }, 150);
      }

      el = null;
    }) as EventListener,
  };

  css.inject();
  fn.bindHandles();

  return {
    refresh() {
      fn.bindHandles();
    },
    destroy() {
      fn.destroy();
    },
  };
}

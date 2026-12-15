import {
  createEffect,
  createSignal,
  onCleanup,
  onBrowser,
} from '@config/solidjs';
import { screen } from '@config/style';

export const useFilterDropdown = (onClose?: () => void, minWidth = 0) => {
  const [open, setOpen] = createSignal(false);
  const [isMobile, setIsMobile] = createSignal(false);
  const [menuRect, setMenuRect] = createSignal<{
    top: number;
    left: number;
    width: number;
  }>();

  let rootRef: HTMLDivElement | undefined;
  const setRootRef = (el: HTMLDivElement) => (rootRef = el);

  const updateMenuRect = () => {
    if (!rootRef) return;
    const r = rootRef.getBoundingClientRect();
    const width = Math.max(r.width, minWidth);
    const margin = 8;
    const maxLeft = window.innerWidth - width - margin;
    const left = Math.min(Math.max(r.left, margin), Math.max(maxLeft, margin));
    setMenuRect({ top: r.bottom + 6, left, width });
  };

  const handleDocPointerDown = (ev: PointerEvent) => {
    if (!rootRef) return;
    if (!(ev.target instanceof Node)) return;
    if (!rootRef.contains(ev.target)) {
      setOpen(false);
      onClose?.();
    }
  };

  createEffect(open, (isOpen) => {
    if (isOpen) updateMenuRect();
  });

  onBrowser(() => {
    document.addEventListener('pointerdown', handleDocPointerDown);
    document.addEventListener('scroll', updateMenuRect, true);
    window.addEventListener('resize', updateMenuRect);
    const mql = window.matchMedia(screen.mobile.replace(/^@media\s*/, ''));
    const upd = () => setIsMobile(mql.matches);
    upd();
    mql.addEventListener('change', upd);
    return () => {
      mql.removeEventListener('change', upd);
      document.removeEventListener('pointerdown', handleDocPointerDown);
      document.removeEventListener('scroll', updateMenuRect, true);
      window.removeEventListener('resize', updateMenuRect);
    };
  });

  return { open, setOpen, isMobile, menuRect, setRootRef, updateMenuRect };
};

export default useFilterDropdown;
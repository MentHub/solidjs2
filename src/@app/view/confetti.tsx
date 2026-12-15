let confettiReady = false;

export const confettiAnimation = {
  load: () => {
    return new Promise<void>((resolve) => {
      if ((window as any).confetti) {
        confettiReady = true;
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src =
        'https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js';
      script.async = true;
      script.onload = () => {
        confettiReady = true;
        resolve();
      };
      document.body.appendChild(script);
    });
  },
  trigger: async () => {
    if (!confettiReady) {
      // Wait briefly if not yet ready
      await new Promise((r) => setTimeout(r, 300));
    }

    const confettiFx = (window as any).confetti;
    if (typeof confettiFx === 'function') {
      confettiFx({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
      });
    }
  },
};

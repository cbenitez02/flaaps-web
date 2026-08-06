function initInteractions() {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  if (prefersReducedMotion) {
    document.querySelectorAll('.reveal-up').forEach((el) => {
      el.classList.add('is-visible');
    });
    return;
  }

  const revealElements = document.querySelectorAll('.reveal-up');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    {
      root: null,
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    },
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  const glowOverlay = document.querySelector<HTMLElement>('.glow-overlay');
  const pageGrid = document.querySelector<HTMLElement>('.page-grid');

  window.addEventListener('mousemove', (e) => {
    const x = e.clientX;
    const y = e.clientY;

    if (glowOverlay) {
      glowOverlay.style.setProperty('--mouse-x', `${x}px`);
      glowOverlay.style.setProperty('--mouse-y', `${y}px`);
    }

    if (pageGrid) {
      pageGrid.style.backgroundPosition = `${x * 0.01}px ${y * 0.01}px`;
    }
  });
}

document.addEventListener('DOMContentLoaded', initInteractions);

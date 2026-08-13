import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function splitWords(el: HTMLElement) {
  const text = el.textContent?.trim() ?? '';
  if (!text || el.dataset.split === 'true') return;

  el.dataset.split = 'true';
  el.innerHTML = text
    .split(/(\s+)/)
    .map((part) => {
      if (/^\s+$/.test(part)) return part;
      return `<span class="gsap-word"><span class="gsap-word-inner">${part}</span></span>`;
    })
    .join('');
}

function initHeroIntro() {
  const hero = document.querySelector<HTMLElement>('.hero-section');
  if (!hero) return;

  const badge = hero.querySelector('.hero-badge');
  const title = hero.querySelector<HTMLElement>('.hero-title');
  const subtitle = hero.querySelector('.hero-subtitle');
  const actions = hero.querySelector('.hero-actions');
  const header = document.querySelector('nav');

  if (title) splitWords(title);
  const words = title?.querySelectorAll('.gsap-word-inner') ?? [];

  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

  if (header) {
    gsap.set(header, { y: -100, autoAlpha: 0 });
    tl.to(header, { y: 0, autoAlpha: 1, duration: 0.9 }, 0.1);
  }

  if (badge) {
    tl.from(badge, { y: 28, autoAlpha: 0, scale: 0.92, duration: 0.7 }, 0.2);
  }

  if (words.length) {
    tl.from(
      words,
      {
        yPercent: 120,
        rotateX: -35,
        autoAlpha: 0,
        duration: 1,
        stagger: 0.045,
      },
      0.35,
    );
  }

  if (subtitle) {
    tl.from(subtitle, { y: 36, autoAlpha: 0, duration: 0.8 }, '-=0.55');
  }

  if (actions) {
    tl.from(
      actions.children,
      { y: 28, autoAlpha: 0, duration: 0.7, stagger: 0.1 },
      '-=0.45',
    );
  }
}

function initScrollReveals() {
  document
    .querySelectorAll<HTMLElement>('section:not(.hero-section):not(#contact), footer')
    .forEach((section) => {
      const cards = section.querySelectorAll('.gsap-card');
      if (cards.length) {
        gsap.from(cards, {
          scrollTrigger: {
            trigger: cards[0],
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
          y: 72,
          autoAlpha: 0,
          rotateX: 10,
          transformOrigin: '50% 100%',
          duration: 0.95,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        });
      }

      const reveals = section.querySelectorAll('.gsap-reveal');
      reveals.forEach((el, i) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
          y: 48,
          autoAlpha: 0,
          duration: 0.95,
          delay: i * 0.04,
          ease: 'power3.out',
        });
      });
    });
}

function initPortfolioParallax() {
  document
    .querySelectorAll<HTMLElement>('.project-row')
    .forEach((row) => {
      const mediaWrap = row.querySelector('.project-media');
      const media = row.querySelector('.project-media img');
      const copy = row.querySelector('.project-copy');
      const reverse = row.dataset.reverse === 'true';

      if (mediaWrap) {
        gsap.from(mediaWrap, {
          scrollTrigger: {
            trigger: row,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
          y: 80,
          autoAlpha: 0,
          duration: 1.1,
          ease: 'power3.out',
        });
      }

      if (copy) {
        gsap.from(copy, {
          scrollTrigger: {
            trigger: row,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
          x: reverse ? -40 : 40,
          autoAlpha: 0,
          duration: 1.05,
          delay: 0.12,
          ease: 'power3.out',
        });
      }

      if (media) {
        gsap.fromTo(
          media,
          { scale: 1.14, yPercent: -6 },
          {
            scale: 1,
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: row,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      }
    });
}

function initMagneticButtons() {
  document
    .querySelectorAll<HTMLElement>('a.bg-primary, .magnetic')
    .forEach((btn) => {
      const strength = 16;

      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(btn, {
          x: x / strength,
          y: y / strength,
          duration: 0.35,
          ease: 'power3.out',
        });
      });

      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: 'elastic.out(1, 0.4)',
        });
      });
    });
}

function initCardHover() {
  document.querySelectorAll<HTMLElement>('.gsap-card').forEach((card) => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, { y: -8, duration: 0.4, ease: 'power3.out' });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { y: 0, duration: 0.5, ease: 'power3.out' });
    });
  });
}

function initHeaderScroll() {
  const header = document.querySelector<HTMLElement>('nav');
  if (!header) return;

  let last = 0;

  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      const y = self.scroll();
      if (y > last && y > 140) {
        gsap.to(header, { y: -100, duration: 0.35, ease: 'power2.out' });
      } else {
        gsap.to(header, { y: 0, duration: 0.35, ease: 'power2.out' });
      }
      last = y;
    },
  });
}

function initGlowAndGrid() {
  const glowOverlay = document.querySelector<HTMLElement>('.glow-overlay');
  const pageGrid = document.querySelector<HTMLElement>('.page-grid');

  window.addEventListener('mousemove', (e) => {
    if (glowOverlay) {
      gsap.to(glowOverlay, {
        '--mouse-x': `${e.clientX}px`,
        '--mouse-y': `${e.clientY}px`,
        duration: 0.55,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }

    if (pageGrid) {
      gsap.to(pageGrid, {
        backgroundPosition: `${e.clientX * 0.015}px ${e.clientY * 0.015}px`,
        duration: 0.85,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
  });
}

function initCta() {
  const section = document.querySelector('#contact');
  const button = section?.querySelector('a.bg-primary');
  if (!section) return;

  gsap.from('#contact .cta-content > *', {
    scrollTrigger: {
      trigger: section,
      start: 'top 75%',
      toggleActions: 'play none none none',
    },
    y: 50,
    autoAlpha: 0,
    scale: 0.96,
    duration: 1,
    stagger: 0.12,
    ease: 'power4.out',
  });

  if (button) {
    gsap.to(button, {
      boxShadow: '0 0 0 14px rgba(255,255,255,0)',
      repeat: -1,
      duration: 2,
      ease: 'power1.out',
      keyframes: [
        { boxShadow: '0 0 0 0 rgba(255,255,255,0.28)' },
        { boxShadow: '0 0 0 16px rgba(255,255,255,0)' },
      ],
    });
  }
}

function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      gsap.to(window, {
        duration: 1.05,
        scrollTo: { y: target, offsetY: 80 },
        ease: 'power3.inOut',
      });
    });
  });
}

function initNavLinkHover() {
  document
    .querySelectorAll<HTMLElement>('nav .hover-underline')
    .forEach((link) => {
      link.addEventListener('mouseenter', () => {
        gsap.to(link, { y: -2, duration: 0.25, ease: 'power2.out' });
      });
      link.addEventListener('mouseleave', () => {
        gsap.to(link, { y: 0, duration: 0.35, ease: 'power2.out' });
      });
    });
}

function showStatic() {
  gsap.set(
    [
      '.reveal-up',
      '.gsap-reveal',
      '.gsap-card',
      '.project-row',
      '.hero-badge',
      '.hero-title',
      '.hero-subtitle',
      '.hero-actions',
      'nav',
      '#contact .cta-content > *',
    ],
    { clearProps: 'all', autoAlpha: 1 },
  );
}

function initInteractions() {
  if (prefersReducedMotion()) {
    showStatic();
    return;
  }

  initHeroIntro();
  initScrollReveals();
  initPortfolioParallax();
  initMagneticButtons();
  initCardHover();
  initHeaderScroll();
  initGlowAndGrid();
  initCta();
  initSmoothAnchors();
  initNavLinkHover();

  requestAnimationFrame(() => ScrollTrigger.refresh());
}

document.addEventListener('DOMContentLoaded', initInteractions);

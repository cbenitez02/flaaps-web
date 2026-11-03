/**
 * Flaaps Web V2 — interacciones (vanilla TS, sin dependencias).
 *
 * Contrato de markup (data-attributes) — ver README:
 *  Capas fijas:   #ch-x #ch-y #ch-box #ch-label #halo
 *  Hero:          [data-word] (spans de palabras del h1), [data-clock], [data-marquee-track]
 *  Reveal:        [data-reveal] (+ data-delay="ms")
 *  Snap mira:     [data-snap]
 *  Nav:           [data-nav], [data-nav-link="<sectionId>"], [data-menu-toggle], [data-menu], [data-menu-icon]
 *  Tema:          [data-theme-toggle], [data-theme-icon]
 *  Manifiesto:    [data-manifesto] > [data-mw]
 *  Proceso:       [data-process-bar]
 *  Soluciones:    [data-service-row][data-index], [data-service-panel], [data-svc-icon|num|title|desc],
 *                 [data-svc-tick][data-index], [data-service-detail][data-index] (mobile), [data-talk-about]
 *  Contacto:      form[data-contact-form], [data-contact-success], [data-success-name|email|time], [data-contact-reset]
 */

const SECTIONS = ['solutions', 'cases', 'method', 'standard', 'contact'];
const GRID = 80;
const NAV_H = 80;
const EASE = 'cubic-bezier(.16,1,.3,1)';
const NARROW = 900;

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) =>
  r.querySelector<T>(s) as T | null;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) =>
  Array.from(r.querySelectorAll<T>(s));
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad2 = (n: number) => String(n).padStart(2, '0');

function initTheme() {
  const btn = $('[data-theme-toggle]');
  const icon = $('[data-theme-icon]');
  const sync = () => {
    const light = document.documentElement.dataset.theme === 'light';
    if (icon) icon.textContent = light ? 'dark_mode' : 'light_mode';
    btn?.setAttribute('aria-label', light ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro');
  };
  btn?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('flaaps-theme', next);
    } catch {}
    sync();
  });
  sync();
}

const fmtTime = () =>
  new Intl.DateTimeFormat('es-AR', {
    timeZone: 'America/Argentina/Buenos_Aires',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date());

function initClock() {
  const els = $$('[data-clock]');
  if (!els.length) return;
  const tick = () => els.forEach((e) => (e.textContent = fmtTime()));
  tick();
  setInterval(tick, 1000);
}

function introHero() {
  if (reduced()) return;
  const words = $$('[data-word]');
  words.forEach((w) => {
    w.style.transition = 'none';
    w.style.transform = 'translateY(108%)';
  });
  void document.body.offsetHeight;
  words.forEach((w, i) => {
    w.style.transition = `transform 1100ms ${EASE} ${150 + i * 70}ms`;
    w.style.transform = 'none';
  });
}

function initReveal() {
  if (reduced()) return;
  const vh = window.innerHeight;
  $$('[data-reveal]').forEach((el) => {
    if (el.getBoundingClientRect().top > vh * 0.92) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(28px)';
      el.dataset.pending = '';
    }
  });
}

function checkReveal() {
  const vh = window.innerHeight;
  $$('[data-pending]').forEach((el) => {
    if (el.getBoundingClientRect().top > vh * 0.92) return;
    const d = Number(el.dataset.delay || 0);
    delete el.dataset.pending;
    el.style.transition = `opacity 900ms ${EASE} ${d}ms, transform 1000ms ${EASE} ${d}ms`;
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
}

function initMarquee() {
  const t = $('[data-marquee-track]');
  if (!t || reduced()) return;
  let x = 0;
  const step = () => {
    const half = t.scrollWidth / 2;
    x -= 0.35;
    if (-x >= half) x += half;
    t.style.transform = `translate3d(${x}px,0,0)`;
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function onScroll() {
  checkReveal();
  const vh = window.innerHeight;
  const nav = $('[data-nav]');
  if (nav) nav.dataset.scrolled = String(window.scrollY > 8);

  let active = '';
  for (const id of SECTIONS) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= 140) active = id;
  }
  $$('[data-nav-link]').forEach((a) => (a.dataset.active = String(a.dataset.navLink === active)));

  const man = $('[data-manifesto]');
  if (man) {
    const words = $$('[data-mw]', man);
    const p = reduced() ? 1 : clamp((vh * 0.85 - man.getBoundingClientRect().top) / (vh * 0.55));
    words.forEach((w, i) => (w.dataset.active = String((i + 0.5) / words.length <= p)));
  }

  const bar = $('[data-process-bar]');
  if (bar) {
    const p = reduced() ? 1 : clamp((vh * 0.9 - bar.getBoundingClientRect().top) / (vh * 0.5));
    bar.style.transform = `scaleX(${p})`;
  }
  if (last) onMove(last);
}

let last: { x: number; y: number } | null = null;
function onMove(e: { x: number; y: number }) {
  last = e;
  const { x, y } = e;
  const halo = $('#halo');
  if (halo && !reduced()) halo.style.transform = `translate(${x - 400}px, ${y - 400}px)`;

  const X = $('#ch-x'),
    Y = $('#ch-y'),
    box = $('#ch-box'),
    label = $('#ch-label');
  if (!X || !Y || !box || !label) return;
  const fine = window.matchMedia('(pointer: fine)').matches;
  const target = document.elementFromPoint(x, y);
  const snap = target?.closest<HTMLElement>('[data-snap]') ?? null;
  const show = fine && window.innerWidth >= NARROW && (y > NAV_H || snap);
  if (!show) return hideCross();

  let lx: number, ly: number;
  if (snap) {
    const b = snap.getBoundingClientRect(),
      pad = 6;
    const bx = Math.round(b.left - pad),
      by = Math.round(b.top - pad);
    const bw = Math.round(b.width + pad * 2),
      bh = Math.round(b.height + pad * 2);
    const r = parseFloat(getComputedStyle(snap).borderTopLeftRadius) || 0;
    Object.assign(box.style, {
      transform: `translate(${bx}px, ${by}px)`,
      width: `${bw}px`,
      height: `${bh}px`,
      borderRadius: `${Math.min(bh / 2, r + pad)}px`,
    });
    X.style.transform = `translateX(${bx}px)`;
    Y.style.transform = `translateY(${by}px)`;
    lx = bx;
    ly = by + bh;
    label.textContent = `W ${Math.round(b.width)} · H ${Math.round(b.height)}`;
  } else {
    const gx = Math.round(x / GRID) * GRID,
      gy = Math.max(GRID * 2, Math.round(y / GRID) * GRID);
    Object.assign(box.style, {
      transform: `translate(${gx - 4}px, ${gy - 4}px)`,
      width: '9px',
      height: '9px',
      borderRadius: '0px',
    });
    X.style.transform = `translateX(${gx}px)`;
    Y.style.transform = `translateY(${gy}px)`;
    lx = gx + 10;
    ly = gy;
    label.textContent = `X ${pad2(gx / GRID)} · Y ${pad2(gy / GRID)}`;
  }
  label.style.transform = `translate(${lx}px, ${ly}px)`;
  X.style.opacity = Y.style.opacity = '0.5';
  box.style.opacity = label.style.opacity = '1';
}

function hideCross() {
  ['#ch-x', '#ch-y', '#ch-box', '#ch-label'].forEach((s) => {
    const el = $(s);
    if (el) el.style.opacity = '0';
  });
}

function initMenu() {
  const btn = $('[data-menu-toggle]'),
    menu = $('[data-menu]'),
    icon = $('[data-menu-icon]');
  if (!btn || !menu) return;
  const set = (open: boolean) => {
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    if (icon) icon.textContent = open ? 'close' : 'menu';
    document.body.style.overflow = open ? 'hidden' : '';
  };
  btn.addEventListener('click', () => set(menu.hidden));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => set(false)));
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1120) set(false);
  });
}

type Service = { icon: string; title: string; desc: string };
function initServices() {
  const rows = $$('[data-service-row]');
  const panel = $('[data-service-panel]');
  if (!rows.length) return;
  const data: Service[] = rows.map((r) => ({
    icon: r.dataset.icon || '',
    title: r.dataset.title || '',
    desc: r.dataset.desc || '',
  }));
  let active = 0;

  const set = (i: number) => {
    const changed = i !== active;
    active = i;
    rows.forEach((r, k) => {
      r.dataset.active = String(k === i);
      r.setAttribute('aria-expanded', String(k === i));
    });
    $$('[data-service-detail]').forEach((d) => (d.hidden = Number(d.dataset.index) !== i));
    $$('[data-svc-tick]').forEach((t) => (t.dataset.active = String(Number(t.dataset.index) === i)));
    if (panel && i >= 0) {
      const s = data[i];
      const put = (k: string, v: string) => {
        const el = $(`[data-svc-${k}]`, panel);
        if (el) el.textContent = v;
      };
      put('icon', s.icon);
      put('num', pad2(i + 1));
      put('title', s.title);
      put('desc', s.desc);
      if (changed && !reduced()) {
        panel.animate(
          [
            { opacity: 0.4, transform: 'translateY(6px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 450, easing: EASE },
        );
      }
    }
  };

  rows.forEach((r, i) => {
    const enter = () => {
      if (window.innerWidth >= NARROW && active !== i) set(i);
    };
    r.addEventListener('mouseenter', enter);
    r.addEventListener('focus', enter);
    r.addEventListener('click', () => set(window.innerWidth < NARROW && active === i ? -1 : i));
  });

  $$('[data-talk-about]').forEach((b) =>
    b.addEventListener('click', () => {
      const s = data[Math.max(0, active)];
      const sel = $<HTMLSelectElement>('[data-contact-form] select[name="need"]');
      if (sel && s) sel.value = s.title;
      const c = document.getElementById('contact');
      if (c)
        window.scrollTo({
          top: c.getBoundingClientRect().top + window.scrollY - NAV_H,
          behavior: reduced() ? 'auto' : 'smooth',
        });
    }),
  );
  set(0);
}

function initContact() {
  const form = $<HTMLFormElement>('[data-contact-form]');
  const success = $('[data-contact-success]');
  if (!form) return;
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const setError = (name: string, msg: string) => {
    const field = form.querySelector<HTMLElement>(`[data-field="${name}"]`);
    if (!field) return;
    field.dataset.error = String(!!msg);
    const out = field.querySelector('[data-error-text]');
    if (out) out.textContent = msg;
    field.querySelector('input,textarea,select')?.setAttribute('aria-invalid', String(!!msg));
  };
  form.addEventListener('input', (e) => {
    const n = (e.target as HTMLInputElement).name;
    if (n) setError(n, '');
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    let ok = true;
    if (!name) {
      setError('name', 'Contanos tu nombre');
      ok = false;
    }
    if (!EMAIL.test(email)) {
      setError('email', 'Ingresá un email válido');
      ok = false;
    }
    if (!ok) return;

    const submit = form.querySelector<HTMLButtonElement>('[type="submit"]');
    submit?.setAttribute('disabled', '');
    submit?.setAttribute('aria-busy', 'true');
    try {
      // TODO: conectar backend (Formspree / Netlify Forms / endpoint propio).
      await new Promise((r) => setTimeout(r, 1100));
      const put = (k: string, v: string) => {
        const el = $(`[data-success-${k}]`);
        if (el) el.textContent = v;
      };
      put('name', name);
      put('email', email);
      put('time', `${fmtTime()} ART`);
      form.hidden = true;
      if (success) success.hidden = false;
    } finally {
      submit?.removeAttribute('disabled');
      submit?.removeAttribute('aria-busy');
    }
  });

  $('[data-contact-reset]')?.addEventListener('click', () => {
    form.reset();
    form.hidden = false;
    if (success) success.hidden = true;
  });
}

function boot() {
  initTheme();
  initClock();
  introHero();
  initReveal();
  initMarquee();
  initMenu();
  initServices();
  initContact();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('mousemove', (e) => onMove({ x: e.clientX, y: e.clientY }), {
    passive: true,
  });
  document.documentElement.addEventListener('mouseleave', () => {
    last = null;
    hideCross();
  });
  requestAnimationFrame(onScroll);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();

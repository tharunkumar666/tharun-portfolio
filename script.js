// Theme toggle, copy the email, one reveal, and the current nav link.
(() => {
  // Light and dark: one button flips data-mode on <html> and remembers it.
  const modeBtn = document.getElementById('mode');
  if (modeBtn) {
    const root = document.documentElement;
    const current = () => root.dataset.mode || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const paint = () => {
      const dark = current() === 'dark';
      modeBtn.setAttribute('aria-pressed', String(dark));
      modeBtn.dataset.state = dark ? 'dark' : 'light';
      modeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      modeBtn.querySelector('[data-label]').textContent = dark ? 'Light theme' : 'Dark theme';
    };
    const flip = () => {
      root.dataset.mode = current() === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('mode', root.dataset.mode); } catch {}
      paint();
    };
    // The new theme spreads out from the button as a growing circle, where the browser can draw it.
    modeBtn.addEventListener('click', () => {
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      modeBtn.classList.remove('is-turning'); void modeBtn.offsetWidth; modeBtn.classList.add('is-turning');
      if (calm || !document.startViewTransition) { flip(); return; }
      const b = modeBtn.getBoundingClientRect();
      const x = b.left + b.width / 2, y = b.top + b.height / 2;
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const t = document.startViewTransition(flip);
      t.ready.then(() => {
        root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 700, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', pseudoElement: '::view-transition-new(root)' });
      }).catch(() => {});
    });
    paint();
  }
  // Mobile menu: the button opens the nav as a panel; a link, Escape or a wide screen closes it.
  const menuBtn = document.getElementById('menu');
  const header = document.querySelector('header.nav');
  if (menuBtn && header) {
    const setOpen = (open) => {
      header.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    menuBtn.addEventListener('click', () => setOpen(!header.classList.contains('is-open')));
    header.querySelectorAll('#site-nav a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && header.classList.contains('is-open')) { setOpen(false); menuBtn.focus(); } });
    matchMedia('(min-width: 60.0625rem)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
  }

  // Figures count up from zero the first time they come into view.
  const calmMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!calmMotion && 'IntersectionObserver' in window) {
    const nums = [...document.querySelectorAll('.figures dd')].map((dd) => {
      const node = dd.firstChild;
      if (!node || node.nodeType !== 3) return null;
      const m = node.textContent.trim().match(/^(\d+)(\.\d+)?$/);
      return m ? { node, end: parseFloat(m[0]), dp: m[2] ? m[2].length - 1 : 0, text: node.textContent } : null;
    }).filter(Boolean);
    const counter = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      counter.unobserve(e.target);
      const n = nums.find((x) => x.node.parentElement === e.target);
      if (!n || n.end === 0) return;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / 1100), eased = 1 - Math.pow(1 - p, 3);
        n.node.textContent = p < 1 ? (n.end * eased).toFixed(n.dp) : n.text;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }), { threshold: 0.6 });
    nums.forEach((n) => counter.observe(n.node.parentElement));
  }

  const toast = document.getElementById('toast');
  const say = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(say.t);
    say.t = setTimeout(() => toast.classList.remove('is-on'), 2200);
  };

  const copy = document.getElementById('copy');
  if (copy) {
    copy.addEventListener('click', async () => {
      const email = 'tharunkumarm2405@gmail.com';
      try { await navigator.clipboard.writeText(email); say('Email copied'); }
      catch { say(email); }
    });
  }

  // One reveal, visible by default: only .js pages hide [data-reveal] until it scrolls in.
  const reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -10% 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  // The nav link for the section in view.
  const links = [...document.querySelectorAll('header nav a[href^="#"]')];
  const targets = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && targets.length) {
    const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.toggleAttribute('aria-current', a.getAttribute('href') === `#${e.target.id}`));
    }), { rootMargin: '-40% 0px -55% 0px' });
    targets.forEach((t) => spy.observe(t));
    addEventListener('scroll', () => { if (scrollY < innerHeight * 0.5) links.forEach((a) => a.removeAttribute('aria-current')); }, { passive: true });
  }
})();

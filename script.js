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
    modeBtn.addEventListener('click', () => {
      root.dataset.mode = current() === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('mode', root.dataset.mode); } catch {}
      paint();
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

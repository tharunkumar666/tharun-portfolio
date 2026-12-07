(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  $('#year').textContent = new Date().getFullYear();

  /* Theme */
  const dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  const themeButton = $('#theme');
  const syncThemeControl = () => {
    themeButton.setAttribute('aria-label', dark() ? 'Use light theme' : 'Use dark theme');
    $('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--bg').trim();
  };
  syncThemeControl();
  $('#theme').addEventListener('click', () => {
    root.dataset.theme = dark() ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    syncThemeControl();
  });

  /* Mobile menu */
  const burger = $('#burger'), nav = $('#nav');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close site navigation' : 'Open site navigation');
  };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      burger.focus();
    }
  });
  matchMedia('(min-width: 961px)').addEventListener('change', () => setMenu(false));

  /* Current section in nav */
  const links = $$('a', nav);
  const setCurrentLink = current => {
    links.forEach(a => {
      const on = a === current;
      a.classList.toggle('on', on);
      on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
    });
  };
  if (CSS.supports('scroll-target-group: auto')) {
    const syncCurrentLink = () => setCurrentLink($('.nav a:target-current'));
    syncCurrentLink();
    addEventListener('scrollend', syncCurrentLink);
  } else {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) setCurrentLink(links.find(a => a.hash === '#' + e.target.id));
    }), { rootMargin: '-40% 0px -55% 0px' });
    $$('section[id]').forEach(s => io.observe(s));
  }


  /* Copy email */
  const toast = $('#toast');
  $('#copy').addEventListener('click', async () => {
    const email = 'tharunkumarm2405@gmail.com';
    try { await navigator.clipboard.writeText(email); toast.textContent = 'Email copied'; }
    catch { toast.textContent = email; }
    toast.classList.add('show');
    clearTimeout(toast.t);
    toast.t = setTimeout(() => toast.classList.remove('show'), 1800);
  });
})();

(() => {
  const nav = document.getElementById('navigation');
  if (!nav) return;
  const bar = nav.querySelector('.nav__bar');
  const menu = nav.querySelector('#menu');
  const open = nav.querySelector('.nav__menu');
  const close = nav.querySelector('.menu__close');
  const setOffset = () => document.documentElement.style.setProperty('--navigation-h', bar.offsetHeight + 'px');
  setOffset();
  addEventListener('resize', setOffset);
  let last = scrollY, travel = 0;
  addEventListener('scroll', () => {
    const y = scrollY, d = y - last;
    last = y;
    if (menu.hidden === false) return;
    if (y < bar.offsetHeight) { travel = 0; nav.removeAttribute('data-hidden'); return; }
    if (d === 0) return;
    if ((d > 0) !== (travel > 0)) travel = 0;
    travel += d;
    if (travel > 24) nav.setAttribute('data-hidden', '');
    else if (travel < -12) nav.removeAttribute('data-hidden');
  }, { passive: true });
  nav.addEventListener('focusin', () => nav.removeAttribute('data-hidden'));
  const show = state => {
    menu.hidden = !state;
    open.setAttribute('aria-expanded', String(state));
    if (state) close.focus(); else open.focus();
  };
  open.addEventListener('click', () => show(true));
  close.addEventListener('click', () => show(false));
  menu.addEventListener('keydown', event => { if (event.key === 'Escape') show(false); });
  menu.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', () => { menu.hidden = true; open.setAttribute('aria-expanded', 'false'); }));
})();

import { listen, on, qs, qsa } from './dom';

/** Fixed navbar behavior: shrink on scroll, mobile collapse, and section scrollspy. */
export function initNavbar(): void {
  const nav = qs<HTMLElement>('#mainNav');
  const toggler = qs<HTMLButtonElement>('#navbarToggler');
  const menu = qs<HTMLElement>('#navbarResponsive');
  if (!nav || !toggler || !menu) return;

  const links = qsa<HTMLAnchorElement>('[data-nav-link]', menu);
  const sections = links
    .map((link) => qs<HTMLElement>(link.hash))
    .filter((section): section is HTMLElement => section !== null);

  const expanded = (): boolean => toggler.getAttribute('aria-expanded') === 'true';

  const setExpanded = (open: boolean): void => {
    menu.classList.toggle('is-open', open);
    toggler.setAttribute('aria-expanded', String(open));
  };

  const sync = (): void => {
    nav.classList.toggle('is-shrunk', window.scrollY > 0);
    const threshold = window.innerHeight * 0.6;
    let activeId: string | null = null;
    for (const section of sections) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= threshold && rect.bottom > 0) activeId = section.id;
    }
    for (const link of links) {
      const active = link.hash === `#${activeId}`;
      link.classList.toggle('is-active', active);
      link.toggleAttribute('aria-current', active);
    }
  };

  listen(toggler, 'click', () => setExpanded(!expanded()));

  for (const link of links) {
    listen(link, 'click', () => {
      if (window.getComputedStyle(toggler).display !== 'none') setExpanded(false);
    });
  }

  listen(document, 'click', (event) => {
    if (expanded() && event.target instanceof Node && !nav.contains(event.target)) setExpanded(false);
  });

  listen(document, 'keydown', (event) => {
    if (event.key === 'Escape' && expanded()) {
      setExpanded(false);
      toggler.focus();
    }
  });

  on(window, 'resize', () => {
    if (window.innerWidth >= 992 && expanded()) setExpanded(false);
  });
  on(window, 'scroll', sync, { passive: true });

  sync();
}

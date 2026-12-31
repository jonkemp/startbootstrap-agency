/** Fixed navbar behavior: shrink on scroll, mobile collapse, and section scrollspy. */
export function initNavbar(): void {
  const nav = document.querySelector<HTMLElement>('#mainNav');
  const toggler = document.querySelector<HTMLButtonElement>('#navbarToggler');
  const menu = document.querySelector<HTMLElement>('#navbarResponsive');
  if (!nav || !toggler || !menu) return;

  const links = Array.from(menu.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
  const sections = links
    .map((link) => document.querySelector<HTMLElement>(link.hash))
    .filter((section): section is HTMLElement => section !== null);

  const setExpanded = (expanded: boolean): void => {
    menu.classList.toggle('is-open', expanded);
    toggler.setAttribute('aria-expanded', String(expanded));
  };

  const updateShrink = (): void => {
    nav.classList.toggle('is-shrunk', window.scrollY > 0);
  };

  const updateScrollSpy = (): void => {
    const threshold = window.innerHeight * 0.6;
    let activeId: string | null = null;
    for (const section of sections) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= threshold && rect.bottom > 0) {
        activeId = section.id;
      }
    }
    for (const link of links) {
      const active = link.hash === `#${activeId}`;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  };

  const onScroll = (): void => {
    updateShrink();
    updateScrollSpy();
  };

  toggler.addEventListener('click', () => {
    setExpanded(toggler.getAttribute('aria-expanded') !== 'true');
  });

  for (const link of links) {
    link.addEventListener('click', () => {
      if (window.getComputedStyle(toggler).display !== 'none') {
        setExpanded(false);
      }
    });
  }

  document.addEventListener('click', (event) => {
    if (menu.classList.contains('is-open') && !nav.contains(event.target as Node)) {
      setExpanded(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      setExpanded(false);
      toggler.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 992 && menu.classList.contains('is-open')) {
      setExpanded(false);
    }
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

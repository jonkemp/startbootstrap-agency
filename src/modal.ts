import { listen, on, qs, qsa } from './dom';

const FOCUSABLE =
  'a[href], button:not(:disabled), input:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

/** Portfolio modal controller: open/close, backdrop, Escape, focus trap, and scroll lock. */
export function initModals(): void {
  const modals = qsa<HTMLElement>('[data-modal]');
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.setAttribute('aria-hidden', 'true');

  let active: HTMLElement | null = null;
  let trigger: HTMLElement | null = null;
  let timer = 0;

  const showBackdrop = (): void => {
    if (!backdrop.isConnected) document.body.append(backdrop);
    window.clearTimeout(timer);
    backdrop.classList.remove('is-closing');
    requestAnimationFrame(() => backdrop.classList.add('show'));
  };

  const hideBackdrop = (): void => {
    backdrop.classList.remove('show');
    backdrop.classList.add('is-closing');
    timer = window.setTimeout(() => {
      backdrop.classList.remove('is-closing');
      backdrop.remove();
    }, 150);
  };

  const open = (modal: HTMLElement, origin: HTMLElement | null): void => {
    if (active && active !== modal) close(false);
    window.clearTimeout(timer);
    active = modal;
    trigger = origin;

    showBackdrop();
    document.body.classList.add('modal-open');
    modal.classList.remove('is-closing');
    modal.removeAttribute('aria-hidden');
    modal.setAttribute('aria-modal', 'true');
    requestAnimationFrame(() => {
      if (active !== modal) return;
      modal.classList.add('show');
      qs<HTMLElement>('.modal__close', modal)?.focus();
    });
  };

  const close = (restoreFocus = true): void => {
    const modal = active;
    if (!modal) return;
    active = null;

    modal.classList.remove('show');
    modal.classList.add('is-closing');
    modal.setAttribute('aria-hidden', 'true');
    modal.removeAttribute('aria-modal');
    hideBackdrop();
    document.body.classList.remove('modal-open');
    window.setTimeout(() => modal.classList.remove('is-closing'), 150);

    if (restoreFocus) trigger?.focus();
    trigger = null;
  };

  listen(document, 'click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const opener = target.closest<HTMLElement>('[data-modal-open]');
    if (opener) {
      const id = opener.getAttribute('href')?.slice(1);
      const modal = id ? document.getElementById(id) : null;
      if (modal?.hasAttribute('data-modal')) {
        event.preventDefault();
        open(modal, opener);
      }
      return;
    }

    if (target.closest('[data-modal-close]') || target === backdrop) close();
  });

  listen(document, 'keydown', (event) => {
    if (!active) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== 'Tab') return;

    const focusable = qsa<HTMLElement>(FOCUSABLE, active);
    if (focusable.length === 0) return;
    const first = focusable[0]!;
    const last = focusable[focusable.length - 1]!;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  const openFromHash = (): void => {
    const modal = modals.find((candidate) => `#${candidate.id}` === window.location.hash);
    if (modal) open(modal, null);
  };

  on(window, 'hashchange', openFromHash);
  openFromHash();
}

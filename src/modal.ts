/** Portfolio modal controller: open/close, backdrop, Escape, focus trap, and scroll lock. */
export function initModals(): void {
  const modals = Array.from(document.querySelectorAll<HTMLElement>('[data-modal]'));
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.setAttribute('aria-hidden', 'true');

  let activeModal: HTMLElement | null = null;
  let lastTrigger: HTMLElement | null = null;
  let hideTimer: number | undefined;

  const showBackdrop = (): void => {
    if (!backdrop.isConnected) document.body.append(backdrop);
    window.clearTimeout(hideTimer);
    backdrop.classList.remove('is-closing');
    requestAnimationFrame(() => backdrop.classList.add('show'));
  };

  const hideBackdrop = (): void => {
    backdrop.classList.remove('show');
    backdrop.classList.add('is-closing');
    hideTimer = window.setTimeout(() => {
      backdrop.classList.remove('is-closing');
      backdrop.remove();
    }, 150);
  };

  const open = (modal: HTMLElement, trigger: HTMLElement | null): void => {
    if (activeModal && activeModal !== modal) close(false);
    window.clearTimeout(hideTimer);
    activeModal = modal;
    lastTrigger = trigger;

    showBackdrop();
    document.body.classList.add('modal-open');
    modal.classList.remove('is-closing');
    modal.removeAttribute('aria-hidden');
    modal.setAttribute('aria-modal', 'true');
    requestAnimationFrame(() => modal.classList.add('show'));

    modal.querySelector<HTMLElement>('.modal__close')?.focus();
  };

  const close = (restoreFocus = true): void => {
    if (!activeModal) return;
    const modal = activeModal;
    activeModal = null;

    modal.classList.remove('show');
    modal.classList.add('is-closing');
    modal.setAttribute('aria-hidden', 'true');
    modal.removeAttribute('aria-modal');
    hideBackdrop();
    document.body.classList.remove('modal-open');

    window.setTimeout(() => modal.classList.remove('is-closing'), 150);

    if (restoreFocus) lastTrigger?.focus();
    lastTrigger = null;
  };

  const getFocusable = (modal: HTMLElement): HTMLElement[] =>
    Array.from(
      modal.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled), input:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
      ),
    );

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const trigger = target.closest<HTMLElement>('[data-modal-open]');
    if (trigger) {
      const id = trigger.getAttribute('href')?.slice(1);
      const modal = id ? document.getElementById(id) : null;
      if (modal?.hasAttribute('data-modal')) {
        event.preventDefault();
        open(modal, trigger);
      }
      return;
    }

    if (target.closest('[data-modal-close]') || target === backdrop) {
      close();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!activeModal) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }

    if (event.key === 'Tab') {
      const focusable = getFocusable(activeModal);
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
    }
  });

  const openFromHash = (): void => {
    const modal = modals.find((candidate) => `#${candidate.id}` === window.location.hash);
    if (modal) open(modal, null);
  };

  window.addEventListener('hashchange', openFromHash);
  openFromHash();
}

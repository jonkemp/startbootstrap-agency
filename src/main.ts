import './styles.css';
import { initContactForm } from './contact-form';
import { initCopyrightYear } from './footer';
import { initModals } from './modal';
import { initNavbar } from './navbar';

function init(): void {
  initNavbar();
  initModals();
  initContactForm();
  initCopyrightYear();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}

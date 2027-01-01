import { listen, qs, qsa } from './dom';

type Field = HTMLInputElement | HTMLTextAreaElement;
type Rule = { required?: string; email?: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RULES: Record<string, Rule> = {
  name: { required: 'A name is required.' },
  email: { required: 'An email is required.', email: 'Email is not valid.' },
  phone: { required: 'A phone number is required.' },
  message: { required: 'A message is required.' },
};

/** Local client-side validation stub for the contact form (no external form service). */
export function initContactForm(): void {
  const form = qs<HTMLFormElement>('#contactForm');
  if (!form) return;

  const success = qs<HTMLElement>('#submitSuccessMessage', form);
  const error = qs<HTMLElement>('#submitErrorMessage', form);
  const inputs = (): Field[] => qsa<Field>('.form-control', form);

  const validate = (input: Field): boolean => {
    const rule = RULES[input.id];
    if (!rule) return true;

    const value = input.value.trim();
    const message =
      rule.required && !value ? rule.required : rule.email && !EMAIL.test(value) ? rule.email : '';

    input.classList.toggle('is-invalid', message !== '');
    input.setAttribute('aria-invalid', String(message !== ''));
    for (const el of qsa<HTMLElement>(`[data-feedback-for="${input.id}"]`, form)) el.textContent = message;
    return message === '';
  };

  for (const input of inputs()) {
    const recheck = (): void => {
      if (input.classList.contains('is-invalid')) validate(input);
    };
    listen(input, 'blur', recheck);
    listen(input, 'input', recheck);
  }

  listen(form, 'submit', (event) => {
    event.preventDefault();
    if (success) success.hidden = true;
    if (error) error.hidden = true;

    const fields = inputs();
    if (!fields.map(validate).every(Boolean)) {
      fields.find((field) => field.classList.contains('is-invalid'))?.focus();
      return;
    }

    // Local stub: wire this up to a backend endpoint when one is available.
    form.reset();
    if (success) success.hidden = false;
  });
}

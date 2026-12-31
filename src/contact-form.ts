type FieldRule = {
  required?: string;
  email?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Local client-side validation stub for the contact form (no external form service). */
export function initContactForm(): void {
  const form = document.querySelector<HTMLFormElement>('#contactForm');
  if (!form) return;

  const successMessage = form.querySelector<HTMLElement>('#submitSuccessMessage');
  const errorMessage = form.querySelector<HTMLElement>('#submitErrorMessage');

  const rules: Record<string, FieldRule> = {
    name: { required: 'A name is required.' },
    email: { required: 'An email is required.', email: 'Email is not valid.' },
    phone: { required: 'A phone number is required.' },
    message: { required: 'A message is required.' },
  };

  const validateField = (input: HTMLInputElement | HTMLTextAreaElement): boolean => {
    const rule = rules[input.id];
    if (!rule) return true;

    const value = input.value.trim();
    let error = '';
    if (rule.required && !value) {
      error = rule.required;
    } else if (rule.email && !EMAIL_PATTERN.test(value)) {
      error = rule.email;
    }

    input.classList.toggle('is-invalid', error !== '');
    input.setAttribute('aria-invalid', String(error !== ''));
    for (const feedback of form.querySelectorAll<HTMLElement>(`[data-feedback-for="${input.id}"]`)) {
      feedback.textContent = error;
    }
    return error === '';
  };

  for (const input of form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('.form-control')) {
    input.addEventListener('blur', () => {
      if (input.classList.contains('is-invalid')) validateField(input);
    });
    input.addEventListener('input', () => {
      if (input.classList.contains('is-invalid')) validateField(input);
    });
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (errorMessage) errorMessage.hidden = true;
    if (successMessage) successMessage.hidden = true;

    const inputs = Array.from(
      form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('.form-control'),
    );
    const valid = inputs.map(validateField).every(Boolean);

    if (!valid) {
      inputs.find((input) => input.classList.contains('is-invalid'))?.focus();
      return;
    }

    // Local stub: wire this up to a backend endpoint when one is available.
    form.reset();
    if (successMessage) successMessage.hidden = false;
  });
}

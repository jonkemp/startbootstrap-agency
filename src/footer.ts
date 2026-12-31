/** Keep the footer copyright year in sync with the current year. */
export function initCopyrightYear(): void {
  const year = document.getElementById('copyrightYear');
  if (year) year.textContent = String(new Date().getFullYear());
}

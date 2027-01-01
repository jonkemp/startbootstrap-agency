import { expect, test } from '@playwright/test';

test('keyboard opening moves focus inside, wraps Tab and restores the opener', async ({ page }) => {
  await page.goto('/');
  const link = page.locator('[data-modal-open]').first();
  await link.focus();
  await link.press('Enter');
  const dialog = page.getByRole('dialog');
  const first = dialog.getByRole('button', { name: 'Close modal' });
  await expect(first).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(dialog.getByRole('button', { name: 'Close Project' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(first).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(link).toBeFocused();
});

test('initial and changed URL fragments focus the active modal', async ({ page }) => {
  await page.goto('/#portfolioModal1');
  await expect(page.locator('#portfolioModal1 .modal__close')).toBeFocused();
  await page.evaluate(() => { location.hash = 'portfolioModal2'; });
  const close = page.locator('#portfolioModal2 .modal__close');
  await expect(close).toBeFocused();
  await close.click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('closing before the next frame cannot reopen the dialog or steal focus', async ({ page }) => {
  await page.goto('/');
  const link = page.locator('[data-modal-open]').first();
  await link.evaluate((opener) => {
    opener.click();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  });
  await expect(page.locator('.modal-backdrop')).toHaveCount(0);
  await expect(page.locator('#portfolioModal1')).toBeHidden();
  await expect(link).toBeFocused();
});

test('clicking a portfolio link returns focus to that link on dismissal', async ({ page }) => {
  await page.goto('/');
  const link = page.locator('[data-modal-open]').nth(1);
  await link.click();
  const close = page.locator('#portfolioModal2 .modal__close');
  await expect(close).toBeFocused();
  await close.click();
  await expect(link).toBeFocused();
});

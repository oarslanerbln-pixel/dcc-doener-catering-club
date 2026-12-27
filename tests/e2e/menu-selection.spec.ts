import { expect, test } from '@playwright/test';

test('a menu preserves the event and can be customized', async ({ page }) => {
  await page.goto('/?lang=de#rechner');
  await page.getByTestId('event-type-festival').click();
  await page.getByTestId('guest-input').fill('120');
  await page.getByTestId('wizard-next').click();
  await page.getByTestId('menu-live').click();
  await page.getByTestId('wizard-step-1').click();
  await expect(page.getByTestId('event-type-festival')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('guest-input')).toHaveValue('120');
  await expect(page.getByTestId('summary-gross')).toContainText('4.357,30');
  await page.getByTestId('wizard-step-3').click();
  await page.getByTestId('extra-dessert').click();
  await page.getByTestId('wizard-step-2').click();
  await expect(page.getByTestId('menu-live')).toHaveAttribute('aria-pressed', 'false');
});

test('the Duo billing minimum never overwrites the guest count', async ({ page }) => {
  await page.goto('/?lang=tr#rechner');
  await page.getByTestId('guest-input').fill('30');
  await page.getByTestId('wizard-step-2').click();
  await page.locator('.wiz-custom summary').click();
  await page.getByTestId('meat-duo').click();
  await expect(page.getByTestId('duo-min-warning')).toContainText('100');
  await page.getByTestId('menu-seitan').click();
  await expect(page.getByTestId('duo-min-warning')).toBeHidden();
  await page.getByTestId('wizard-step-1').click();
  await expect(page.getByTestId('guest-input')).toHaveValue('30');
});

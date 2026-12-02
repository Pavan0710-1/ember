import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { dateKey, nextDate, slots } from '../src/lib/model.js';
import { pages } from '../src/lib/content.js';

const currencies = '$124.00';
const example = { name: 'Alex Example', email: 'alex@example.com' };
async function details(page) {
  await page.locator('input[name=name]').fill(example.name);
  await page.locator('input[name=email]').fill(example.email);
}

test('every page renders with working assets, unique title and no viewport overflow', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const titles = new Set();
  for (const route of ['', ...Object.keys(pages)]) {
    const response = await page.goto('/' + (route ? route + '/' : ''));
    expect(response.status()).toBe(200);
    await expect(page.locator('h1')).toBeVisible();
    titles.add(await page.title());
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(overflow, route).toBeLessThanOrEqual(1);
    const eagerImages = page.locator('img[loading=eager]');
    for (const image of await eagerImages.all()) {
      await expect.poll(() => image.evaluate(node => node.complete && node.naturalWidth > 0)).toBe(true);
    }
  }
  expect(titles.size).toBe(Object.keys(pages).length + 1);
  expect(errors).toEqual([]);
});

test('automated WCAG accessibility checks across every page', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const route of ['/', ...Object.keys(pages).map(path => '/' + path + '/')]) {
    await page.goto(route);
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
    expect(violations.map(({ id, nodes }) => ({ id, nodes: nodes.map(node => node.target) })), route).toEqual([]);
  }
});

test('menu filters, allergen details and QR code', async ({ page }) => {
  await page.goto('/menu/');
  await page.getByLabel('Dietary preference').selectOption('Vegan');
  await expect(page.getByText('2 items')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Wood-Fired Ribeye' })).toBeHidden();
  await page.locator('#mushrooms summary').click();
  await expect(page.locator('#mushrooms').getByText('Soy.')).toBeVisible();
  await page.getByLabel('Category').selectOption('To begin');
  await expect(page.getByText('No dishes match these filters.')).toBeVisible();
  await page.getByRole('link', { name: 'QR menu', exact: true }).first().click();
  await expect(page.getByRole('img', { name: 'QR code for the EMBER table menu' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Copy menu link' })).toBeEnabled();
});

test('closed days are rejected and a reviewed reservation confirms without network writes', async ({ page }) => {
  const writes = [];
  page.on('request', req => { if (req.method() !== 'GET') writes.push(req.url()); });
  const today = dateKey();
  const dates = Array.from({ length: 10 }, (_, index) => nextDate(today, index + 1));
  await page.goto('/reservations/');
  await page.getByLabel('Date', { exact: true }).fill(dates.find(day => !slots(day).length));
  await expect(page.getByRole('combobox', { name: 'Time', exact: true })).toBeDisabled();
  const day = dates.find(day => slots(day).length);
  await page.getByLabel('Date', { exact: true }).fill(day);
  await page.getByRole('combobox', { name: 'Time', exact: true }).selectOption(slots(day)[0]);
  await page.getByRole('combobox', { name: 'Guests', exact: true }).selectOption('4');
  await page.getByRole('combobox', { name: 'Seating', exact: true }).selectOption('Hearth counter');
  await page.getByRole('combobox', { name: 'Special occasion', exact: true }).selectOption('Birthday');
  await page.getByLabel('Dietary requirements').fill('Example only');
  await page.getByRole('button', {name:'Continue to guest details'}).click();
  await details(page);
  await page.getByLabel('Phone').fill('0400 000 000');
  await page.getByRole('button', { name: 'Review reservation' }).click();
  await expect(page.locator('[data-summary]')).toContainText('Hearth counter');
  await page.getByRole('button', { name: 'Edit details' }).click();
  await expect(page.getByRole('combobox', { name: 'Guests', exact: true })).toHaveValue('4');
  await page.getByRole('button', {name:'Continue to guest details'}).click();
  await page.getByRole('button', { name: 'Review reservation' }).click();
  await page.getByRole('button', { name: 'Simulate confirmation' }).click();
  await expect(page.locator('[data-form-success]')).toBeFocused();
  expect(writes).toEqual([]);
});

test('mixed takeaway and voucher cart persists and simulates checkout', async ({ page }) => {
  await page.goto('/takeaway/');
  await page.getByRole('button', { name: 'Add Hearth Sourdough', exact: true }).click();
  await page.goto('/vouchers/');
  await page.getByRole('button', { name: 'Add demo voucher' }).click();
  await page.getByRole('link', { name: 'View cart', exact: true }).click();
  await page.reload();
  await page.getByRole('button', { name: 'Add one Hearth Sourdough' }).click();
  await expect(page.locator('[data-cart-total]')).toContainText(currencies);
  await expect(page.getByLabel('Pickup time')).toBeVisible();
  await page.getByLabel('Voucher recipient email').fill('recipient@example.com');
  await details(page);
  await page.getByRole('button', { name: 'Review demo checkout' }).click();
  await expect(page.locator('[data-summary]')).toContainText(currencies);
  await page.getByRole('button', { name: 'Simulate confirmation' }).click();
  await expect(page.getByRole('heading', { name: 'Demo order confirmed' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Your cart', exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByText('Your demonstration cart is empty.')).toBeVisible();
});

test('event enquiry and contact form each finish with a local demo reference', async ({ page }) => {
  await page.goto('/events/');
  await page.getByLabel('Preferred date').fill(nextDate(dateKey(), 2));
  await page.getByLabel('Guests', { exact: true }).fill('12');
  await details(page);
  await page.getByRole('button', { name: 'Review enquiry' }).click();
  await page.getByRole('button', { name: 'Simulate confirmation' }).click();
  await expect(page.getByText(/Demo reference EVENT-/)).toBeVisible();
  await page.goto('/contact/');
  await page.getByText('Is EMBER a real restaurant?').click();
  await expect(page.getByText(/EMBER is a fictional restaurant designed/)).toBeVisible();
  await page.getByLabel('How can we help?').fill('Demo question');
  await details(page);
  await page.getByRole('button', { name: 'Review message' }).click();
  await page.getByRole('button', { name: 'Simulate confirmation' }).click();
  await expect(page.getByText(/Demo reference MSG-/)).toBeVisible();
});

test('gallery supports next, keyboard dismissal and focus return', async ({ page }) => {
  await page.goto('/gallery/');
  const first = page.locator('[data-gallery-image]').first();
  await first.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: 'Next photograph' }).click();
  await expect(page.getByRole('dialog')).toHaveAccessibleName('Charred octopus');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(first).toBeFocused();
});

test('reduced-motion users can navigate with JavaScript disabled', async ({ browser, isMobile }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, reducedMotion: 'reduce', isMobile, viewport: { width: isMobile ? 390 : 1200, height: 800 } });
  await page.goto('http://127.0.0.1:4173/');
  await page.getByRole('link', { name: 'Explore the menu' }).click();
  await expect(page.getByRole('heading', { name: 'The Food Menu' })).toBeVisible();
  await expect(page.locator('#ribeye')).toBeVisible();
  await page.close();
});

test('mobile navigation can be opened, dismissed with Escape and used at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Open navigation' });
  await toggle.click();
  const nav = page.getByRole('navigation', { name: 'Mobile navigation' });
  await expect(nav).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(nav).toBeHidden();
  await expect(toggle).toBeFocused();
  await toggle.click();
  await nav.getByRole('link', { name: 'Gallery' }).click();
  await expect(page.getByRole('heading', { name: 'EMBER in Pictures' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
});

test('scroll motion runs and can be disabled while the page is open', async ({ page }) => {
  await page.goto('/');
  const canvas = page.locator('.embers');
  await expect.poll(() => canvas.evaluate(node => node.width)).toBeGreaterThan(300);
  await page.evaluate(() => scrollTo(0, 290));
  const heroPhoto = page.locator('.hero-plate');
  await expect.poll(() => heroPhoto.evaluate(node => getComputedStyle(node).transform)).not.toBe('none');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(() => heroPhoto.evaluate(node => getComputedStyle(node).transform)).toBe('none');
});

test('a tasting selection carries its three-course summary into booking', async ({ page }) => {
  await page.goto('/tasting/');
  await page.getByLabel('Choose your tasting menu').selectOption('Plant-based');
  const chapter = page.locator('[data-course]:visible');
  for (const dish of ['Coal-Roasted Carrots', 'King Oyster Mushrooms', 'Wood-Roasted Stone Fruit']) {
    await expect(chapter.getByRole('heading')).toHaveText(dish);
    await page.locator('[data-forward]').click();
  }
  await expect(page.locator('.tasting-summary:visible')).toContainText('AUD $76');
  await page.getByRole('link', { name: 'Reserve this experience' }).click();
  await expect(page.getByLabel('Dining experience')).toHaveValue('Plant-based');
});

test('photographic cover and booking stay usable when WebGL is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type, ...args) {
      if (type.startsWith('webgl')) return null;
      return getContext.call(this, type, ...args);
    };
  });
  await page.goto('/');
  await page.getByRole('button', { name: /Explore the stoneware/ }).click();
  await expect(page.getByText(/3D unavailable/)).toBeVisible();
  await expect(page.locator('#vessel')).toBeHidden();
  await expect(page.locator('.hero-actions a').first()).toHaveAttribute('href','/reservations/');
});

test('floor plan, drinks and priced tasting itinerary reach the booking form', async ({page}) => {
  await page.goto('/');
  const seat = page.getByRole('button', {name:'Table for two', exact:true});
  await seat.click();
  await expect(seat).toHaveAttribute('aria-pressed','true');
  await page.getByRole('link',{name:'Build a tasting menu'}).click();
  await expect(page.getByLabel('Dining setting')).toHaveValue('Table for two');
  await page.getByLabel('Drink pairing').selectOption('Alcohol-free');
  for (let step=0; step<3; step++) await page.locator('[data-forward]').click();
  await expect(page.locator('.tasting-summary:visible')).toContainText('AUD $138');
  await page.getByRole('link',{name:'Reserve this experience'}).click();
  await expect(page.getByRole('combobox',{name:'Seating',exact:true})).toHaveValue('Table for two');
  await expect(page.getByLabel('Drink pairing')).toHaveValue('Alcohol-free');
});

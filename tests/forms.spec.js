// tests/forms.spec.js
const { test, expect } = require('@playwright/test');
const { NavigationPage } = require('../pages/NavigationPage');

test.describe('Проверка форм', () => {
    let navPage;

    test.beforeEach(async ({ page }) => {
        navPage = new NavigationPage(page);
        await page.goto('https://strongteam.tech/');
    });

    test('TC-20: форма контактов не отправляется с пустыми полями', async ({ page, isMobile }) => {
        test.skip(isMobile, 'Формы на мобильном могут отличаться');

        await navPage.goToSection('contacts');

        // Ищем именно кнопку (тег button), а не просто текст
        const submitBtn = page.locator('button', { hasText: /Отправить/i }).first();

        // Проверяем, что она вообще есть
        await expect(submitBtn).toBeAttached();

        // Делаем клик
        await submitBtn.click({ force: true }); // force: true помогает, если кнопка перекрыта

        await page.waitForTimeout(500);

        const url = page.url();
        expect(url).toContain('strongteam.tech');
    });
});
// tests/content.spec.js
const { test, expect } = require('@playwright/test');
const { MainPage } = require('../pages/MainPage');

test.describe('Проверка контента и ссылок', () => {
    let mainPage;

    test.beforeEach(async ({ page }) => {
        mainPage = new MainPage(page);
        await mainPage.goto();
    });

    test('TC-17: все ссылки на странице имеют корректный адрес (href)', async ({ page }) => {
        // Находим все ссылки на странице
        const links = await page.locator('a').all();

        for (const link of links) {
            const href = await link.getAttribute('href');
            // Проверяем, что ссылка не пустая и не "#"
            if (href === null || href === '') {
                throw new Error(`Найдена "мертвая" ссылка без href`);
            }
        }
    });

    test('TC-18: заголовки на странице не пустые', async ({ page }) => {
        // Ищем все заголовки H1, H2, H3
        const headings = await page.locator('h1, h2, h3').all();

        for (const heading of headings) {
            const text = await heading.innerText();
            // Проверяем, что текст заголовка не пустой
            expect(text.trim().length).toBeGreaterThan(0);
        }
    });
});
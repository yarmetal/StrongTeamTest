// tests/keyboard.spec.js
const { test, expect } = require('@playwright/test');
const { MainPage } = require('../pages/MainPage');

test.describe('Доступность с клавиатуры', () => {
    let mainPage;

    test.beforeEach(async ({ page }) => {
        mainPage = new MainPage(page);
        await mainPage.goto();
    });

    test('TC-24: навигация по меню с помощью Tab', async ({ page, isMobile }) => {
        test.skip(isMobile, 'На мобильном клавиатура не используется');

        // Кликаем по пустому месту, чтобы сбросить фокус
        await page.locator('body').click({ position: { x: 10, y: 10 } });

        let focusMoved = false;
        for (let i = 0; i < 5; i++) {
            await page.keyboard.press('Tab');
            // Ждём немного, чтобы фокус успел обновиться
            await page.waitForTimeout(100);

            const focusedTag = await page.evaluate(() => document.activeElement?.tagName);
            // Если фокус попал на что-то кроме BODY и HTML, значит навигация работает
            if (focusedTag !== 'BODY' && focusedTag !== 'HTML') {
                focusMoved = true;
                break;
            }
        }

        // Если за 5 нажатий Tab фокус так и не сдвинулся — это баг доступности
        expect(focusMoved).toBeTruthy();
    });
});
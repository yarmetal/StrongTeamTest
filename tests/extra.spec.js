const { test, expect } = require('@playwright/test');
const { MainPage } = require('../pages/MainPage');

test.describe('Дополнительные проверки', () => {
    let mainPage;

    test.beforeEach(async ({ page }) => {
        mainPage = new MainPage(page);
    });

    test('TC-05: появляется уведомление о cookie', async ({ context }) => {
        await context.clearCookies();
        await mainPage.goto();
        await expect(mainPage.cookieBanner).toBeAttached();
    });

    test('TC-06: сайт работает на мобильном', async ({ page, isMobile }) => {
        test.skip(!isMobile, 'Этот тест только для мобильного проекта');
        await mainPage.goto();
        await expect(mainPage.body).toBeAttached();

        const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
        const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
        expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
    });
});
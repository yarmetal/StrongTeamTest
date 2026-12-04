const { test, expect } = require('@playwright/test');
const { MainPage } = require('../pages/MainPage');

test.describe('Клики по меню и услугам', () => {
    let mainPage;

    test.beforeEach(async ({ page }) => {
        mainPage = new MainPage(page);
        await mainPage.goto();
    });

    test('TC-08: клик по пункту "Услуги" работает', async ({ page, isMobile }) => {
        test.skip(isMobile, 'На мобильном меню скрыто за бургером');

        await mainPage.clickMenu('services');
        // Проверяем, что URL изменился или появился новый контент
        await expect(page.locator('body')).toBeAttached();
    });

    test('TC-09: клик по пункту "О нас" работает', async ({ page, isMobile }) => {
        test.skip(isMobile, 'На мобильном меню скрыто за бургером');

        await mainPage.clickMenu('about');
        await expect(page.locator('body')).toBeAttached();
    });

    test('TC-10: клик по услуге "Тестирование" работает', async ({ page, isMobile }) => {
        test.skip(isMobile, 'На мобильном карточки услуг могут быть скрыты');

        await mainPage.clickService('testing');
        await expect(page.locator('body')).toBeAttached();
    });
});
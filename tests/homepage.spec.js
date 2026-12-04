const { test, expect } = require('@playwright/test');
const { MainPage } = require('../pages/MainPage');

test.describe('Главная страница', () => {
    let mainPage;

    test.beforeEach(async ({ page }) => {
        mainPage = new MainPage(page);
        await mainPage.goto();
    });

    test('TC-01: главная страница открывается', async ({ page }) => {
        await expect(page).toHaveTitle(/СТРОНГТИМ/i);
        await expect(mainPage.body).toBeAttached();
    });

    test('TC-02: верхнее меню кликается', async ({ isMobile }) => {
        test.skip(isMobile, 'На мобильном меню скрыто за бургером');

        await expect(mainPage.menuItems.services).toBeVisible();
        await expect(mainPage.menuItems.about).toBeVisible();
        await expect(mainPage.menuItems.work).toBeVisible();
        await expect(mainPage.menuItems.vacancies).toBeVisible();
        await expect(mainPage.menuItems.contacts).toBeVisible();
    });

    test('TC-03: карточки услуг отображаются', async () => {
        await expect(mainPage.services.testing).toBeAttached();
        await expect(mainPage.services.dev).toBeAttached();
        await expect(mainPage.services.design).toBeAttached();
        await expect(mainPage.services.analytics).toBeAttached();
        await expect(mainPage.services.outsourcing).toBeAttached();
        await expect(mainPage.services.audit).toBeAttached();
        await expect(mainPage.services.education).toBeAttached();
        await expect(mainPage.services.school).toBeAttached();
    });

    test('TC-04: блок "О нас" содержит нужные тексты', async () => {
        await expect(mainPage.aboutTeam).toBeAttached();
        await expect(mainPage.aboutEmployee).toBeAttached();
    });

    test('TC-07: title содержит название компании', async ({ page }) => {
        await expect(page).toHaveTitle(/СТРОНГТИМ/i);
    });
});
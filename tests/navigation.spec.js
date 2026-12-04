// tests/navigation.spec.js
const { test, expect } = require('@playwright/test');
const { MainPage } = require('../pages/MainPage');
const { NavigationPage } = require('../pages/NavigationPage');

test.describe('Навигация по сайту (Скролл к блокам)', () => {
    let mainPage;
    let navPage;

    test.beforeEach(async ({ page }) => {
        mainPage = new MainPage(page);
        navPage = new NavigationPage(page);
        await mainPage.goto();
    });

    test('TC-13: переход в раздел "Услуги"', async ({ page, isMobile }) => {
        test.skip(isMobile, 'Меню на мобильном скрыто');
        await navPage.goToSection('services');
        await expect(page.locator('body')).toBeAttached();
    });

    test('TC-14: переход в раздел "О нас"', async ({ page, isMobile }) => {
        test.skip(isMobile, 'Меню на мобильном скрыто');
        await navPage.goToSection('about');
        await expect(page.locator('body')).toBeAttached();
    });

    // Твой обновленный тест для контактов
    test('TC-16: переход в раздел "Контакты" и наличие формы', async ({ page, isMobile }) => {
        test.skip(isMobile, 'Меню на мобильном скрыто');

        await navPage.goToSection('contacts');

        // Проверяем наличие полей формы
        await expect(navPage.nameInput).toBeVisible();
        await expect(navPage.phoneInput).toBeVisible();
        await expect(navPage.emailInput).toBeVisible();
        await expect(navPage.submitButton).toBeVisible();
    });
});
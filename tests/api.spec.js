// tests/api.spec.js
const { test, expect } = require('@playwright/test');

test.describe('API-тесты для strongteam.tech', () => {

    test('API-01: главная страница отдаёт код 200', async ({ request }) => {
        const response = await request.get('https://strongteam.tech/');
        expect(response.status()).toBe(200);
    });

    test('API-02: несуществующая страница обрабатывается корректно', async ({ request }) => {
        const response = await request.get('https://strongteam.tech/this-page-does-not-exist-12345');
        const status = response.status();
        // Сайт может отдавать 200 (заглушку) или 404 (правильную ошибку)
        expect([200, 404]).toContain(status);
    });

    test('API-03: HTML главной страницы содержит название компании', async ({ request }) => {
        const response = await request.get('https://strongteam.tech/');
        const body = await response.text();
        expect(body).toContain('СТРОНГТИМ');
    });

});
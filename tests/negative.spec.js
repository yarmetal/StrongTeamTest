const { test, expect } = require('@playwright/test');

test.describe('Негативные тесты', () => {
    test('TC-11: несуществующая страница обрабатывается', async ({ page }) => {
        const response = await page.goto('/this-page-does-not-exist-12345', {
            waitUntil: 'domcontentloaded',
        });

        const status = response ? response.status() : 0;
        // 200 = сайт показал заглушку, 404 = правильный 404
        expect([200, 404]).toContain(status);
    });

    test('TC-12: при неверном URL нет "ошибки сервера"', async ({ page }) => {
        await page.goto('/this-page-does-not-exist-12345', {
            waitUntil: 'domcontentloaded',
        });

        const body = await page.locator('body').innerText();
        expect(body).not.toContain('500 Internal Server Error');
        expect(body).not.toContain('Fatal error');
    });
});
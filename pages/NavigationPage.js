// pages/NavigationPage.js
class NavigationPage {
    constructor(page) {
        this.page = page;

        // Пункты меню
        this.menu = {
            services: page.getByText(/Услуги/i).first(),
            about: page.getByText(/О нас/i).first(),
            work: page.getByText(/Работа у нас/i).first(),
            vacancies: page.getByText(/Вакансии/i).first(),
            contacts: page.getByText(/Контакты/i).first(),
        };

        // Более надёжные селекторы для формы (используем атрибуты input)
        this.nameInput = page.locator('input[placeholder="Ваше имя"]').first();
        this.phoneInput = page.locator('input[placeholder="Телефон"]').first();
        this.emailInput = page.locator('input[placeholder="Электронная почта"]').first();
        this.submitButton = page.getByRole('button', { name: /Отправить/i }).first();
    }

    async goToSection(sectionKey) {
        await this.menu[sectionKey].click();
        // Ждём, чтобы страница успела прокрутиться
        await this.page.waitForTimeout(1000);
    }
}

module.exports = { NavigationPage };
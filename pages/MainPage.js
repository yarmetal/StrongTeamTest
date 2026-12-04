// pages/MainPage.js

class MainPage {
    constructor(page) {
        this.page = page;

        // Основные элементы страницы
        this.title = page.locator('title');
        this.body = page.locator('body');
        this.cookieBanner = page.getByText(/Политикой конфиденциальности|Яндекс\.Метрика/i).first();

        // Пункты меню
        this.menuItems = {
            services: page.getByText(/Услуги/i).first(),
            about: page.getByText(/О нас/i).first(),
            work: page.getByText(/Работа у нас/i).first(),
            vacancies: page.getByText(/Вакансии/i).first(),
            contacts: page.getByText(/Контакты/i).first(),
        };

        // Карточки услуг
        this.services = {
            testing: page.getByText(/Тестирование/i).first(),
            dev: page.getByText(/Разработка/i).first(),
            design: page.getByText(/Дизайн/i).first(),
            analytics: page.getByText(/аналитика/i).first(),
            outsourcing: page.getByText(/внештатных/i).first(),
            audit: page.getByText(/Аудит/i).first(),
            education: page.getByText(/Обучение/i).first(),
            school: page.getByText(/ИТ-Школа/i).first(),
        };

        // Блок "О нас"
        this.aboutTeam = page.getByText(/Найм команды/i).first();
        this.aboutEmployee = page.getByText(/Найм сотрудника/i).first();
    }

    // Переход на главную страницу
    async goto() {
        await this.page.goto('/', { waitUntil: 'domcontentloaded', timeout: 60000 });
    }

    // Клик по пункту меню
    async clickMenu(menuKey) {
        await this.menuItems[menuKey].click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    // Клик по карточке услуги
    async clickService(serviceKey) {
        await this.services[serviceKey].click();
        await this.page.waitForLoadState('domcontentloaded');
    }
}

module.exports = { MainPage };

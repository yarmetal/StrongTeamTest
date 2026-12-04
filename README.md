# 🚀 Автотесты для сайта СТРОНГТИМ (strongteam.tech)

[![Playwright Tests](https://github.com/yarmetal/StrongTeamTest/actions/workflows/playwright.yml/badge.svg?branch=develop)](https://github.com/yarmetal/StrongTeamTest/actions/workflows/playwright.yml)

Добро пожаловать в репозиторий с автотестами для сайта [strongteam.tech](https://strongteam.tech).  
Проект создан в учебных целях, но полностью повторяет структуру реального коммерческого проекта по автоматизации тестирования.

## 📋 Что это за проект?

Это **фреймворк для автоматизированного тестирования** веб-сайта, написанный на **JavaScript** с использованием **Playwright**.  
Здесь есть всё: от тест-плана и тест-кейсов до готовых UI- и API-автотестов, отчётов и CI (непрерывной интеграции). Проект покрывает главную страницу, навигацию по всем разделам сайта (Услуги, О нас, Работа у нас, Вакансии, Контакты), проверяет работу сервера на уровне API-запросов, а также контент (ссылки, заголовки), доступность, SEO-мета-теги, формы и навигацию с клавиатуры.

## 🛠 Технологии

* **JavaScript** — язык программирования
* **Playwright** — инструмент для UI- и API-тестов
* **Node.js** — среда для запуска JavaScript-кода
* **Page Object Model (POM)** — паттерн для удобного хранения селекторов
* **Allure** — красивый отчёт о результатах тестов
* **GitHub Actions** — автозапуск тестов (CI)

## 📁 Структура проекта (полная)

```text
StrongTeamTest/
│
├── 📂 pages/                        # Page Object Model (POM)
│   ├── MainPage.js                  # Класс MainPage (главная страница)
│   └── NavigationPage.js            # Класс NavigationPage (переходы по меню)
│
├── 📂 tests/                        # Автотесты (spec-файлы)
│   ├── homepage.spec.js             # TC-01…TC-04, TC-07 (UI)
│   ├── extra.spec.js                # TC-05, TC-06 (UI)
│   ├── clicks.spec.js               # TC-08…TC-10 (UI)
│   ├── negative.spec.js             # TC-11, TC-12 (UI)
│   ├── navigation.spec.js           # TC-13…TC-16 (UI)
│   ├── api.spec.js                  # API-01…API-03 (API)
│   ├── content.spec.js              # TC-17, TC-18 (контент)
│   ├── accessibility.spec.js        # TC-19 (доступность)
│   ├── forms.spec.js                # TC-20 (формы)
│   ├── seo_and_links.spec.js        # TC-21…TC-23 (SEO и ссылки)
│   └── keyboard.spec.js             # TC-24 (клавиатура)
│
├── 📂 src/                          # Документация
│   ├── test-plan.md                 # Тест-план
│   ├── test-scenario.md             # Сценарии
│   ├── test-cases.md                # Тест-кейсы
│   └── checklist.md                 # Чек-лист
│
├── 📂 .github/workflows/            # CI (GitHub Actions)
│   └── playwright.yml
│
├── 📄 package.json
├── 📄 playwright.config.js
├── 📄 TEST_COVERAGE.md
├── 📄 .gitignore
└── 📄 README.md
```

## 🧪 Покрытие тестами

В проекте **52 теста** (26 тест-кейсов × 2 браузерных профиля).  
Подробное описание каждого теста и таблица с результатами находятся в отдельном файле:

👉 [Полное покрытие тестами (TEST_COVERAGE.md)](TEST_COVERAGE.md)

### Краткая сводка

| Группа | Файл | Что проверяем |
| :--- | :--- | :--- |
| **Главная страница** | `homepage.spec.js` | Открытие, title, меню, 8 карточек услуг, блок «О нас» |
| **Дополнительно** | `extra.spec.js` | Cookie-баннер, адаптивность |
| **Клики** | `clicks.spec.js` | Клики по меню и карточкам услуг |
| **Негативные** | `negative.spec.js` | Несуществующая страница (404) |
| **Навигация** | `navigation.spec.js` | Переходы в разделы «Услуги», «О нас», «Контакты» |
| **API** | `api.spec.js` | Проверка HTTP-статусов и содержимого ответов сервера |
| **Контент** | `content.spec.js` | Проверка ссылок и заголовков |
| **Доступность** | `accessibility.spec.js` | Наличие `alt` у картинок |
| **Формы** | `forms.spec.js` | Валидация полей формы |
| **SEO и ссылки** | `seo_and_links.spec.js` | Мета-теги, соцсети, контакты |
| **Клавиатура** | `keyboard.spec.js` | Доступность с клавиатуры |

### Итого по результатам запуска

* ✅ **43 теста** проходят
* ⏭️ **9 тестов** пропускаются (в мобильном профиле, где это не применимо)
* ❌ **0 тестов** падают

## 🚀 Как запустить тесты

### 1. Клонируй репозиторий
```bash
git clone git@github.com:yarmetal/StrongTeamTest.git
cd StrongTeamTest
```

### 2. Установи зависимости
```bash
npm install
npx playwright install
```

### 3. Запусти тесты

| Команда | Что делает |
| :--- | :--- |
| `npm test` | Запускает все тесты (UI + API + контент + формы) в фоне |
| `npm run test:headed` | Запускает тесты с видимым окном браузера |
| `npm run test:ui` | UI-режим Playwright |
| `npx playwright test tests/api.spec.js` | Запускает только API-тесты |

### 4. Посмотри отчёты

**HTML-отчёт:**
```bash
npm run report
```

**Allure-отчёт:**
```bash
npm run allure:generate
npm run allure:open
```

## ☁️ CI (Continuous Integration)

Настроен **GitHub Actions** (`.github/workflows/playwright.yml`). Тесты запускаются автоматически при каждом коммите в ветку `develop`.

Во вкладке **Actions**:
* 🟢 Все тесты прошли.
* 🔴 Есть упавший тест.

## 📸 Скриншоты при падении

При падении UI-теста Playwright автоматически сохраняет скриншот в папку `test-results/`.

## 📚 Документация (в папке `src/`)

* `test-plan.md` — стратегия тестирования.
* `test-scenario.md` — сценарии.
* `test-cases.md` — тест-кейсы.
* `checklist.md` — чек-лист.

## 🏗️ Page Object Model (POM)

В файле `pages/MainPage.js` реализованы:
* **Селекторы:** `body`, `cookieBanner`, `menuItems`, `services`, `aboutTeam`.
* **Методы:** `goto()`, `clickMenu()`, `clickService()`.

В файле `pages/NavigationPage.js` реализованы:
* **Селекторы:** `menu` (пункты меню), `contactsHeader` («Свяжитесь с нами»), `contactsForm` (поле формы).
* **Методы:** `goToSection(sectionKey)` (прокрутка к нужному блоку).

## 🌐 API-тестирование

API-тесты находятся в файле `tests/api.spec.js`. Они проверяют работу сервера напрямую, без участия браузера:

* **API-01:** Главная страница отдаёт код `200`.
* **API-02:** Несуществующая страница обрабатывается корректно (код `200` или `404`, но не `500`).
* **API-03:** HTML главной страницы содержит название компании «СТРОНГТИМ».

> **Преимущество:** API-тесты работают в 10–20 раз быстрее UI-тестов и помогают понять, лежит ли сервер или проблема только в интерфейсе.

## 🎯 Чему я научился

* ✅ Тест-план, сценарии, тест-кейсы
* ✅ Playwright (селекторы, клики, проверки)
* ✅ Page Object Model (POM)
* ✅ Позитивные и негативные UI-тесты
* ✅ Два браузерных профиля (Desktop и Mobile)
* ✅ Тестирование одностраничных приложений (скролл к блокам)
* ✅ API-тестирование (проверка HTTP-статусов и содержимого ответов)
* ✅ Проверка контента (ссылки, заголовки)
* ✅ Проверка доступности (Accessibility: `alt` у картинок)
* ✅ Тестирование форм (валидация полей)
* ✅ SEO-проверки (мета-теги, социальные ссылки)
* ✅ Навигация с клавиатуры (Tab)
* ✅ Allure и HTML-отчёты
* ✅ CI (GitHub Actions)
* ✅ Git и GitHub

---

### 👤 Автор
**Игорь (yarmetal)** — начинающий QA Automation Engineer.

⭐ *Если проект был полезен — поставь звёздочку на GitHub!*

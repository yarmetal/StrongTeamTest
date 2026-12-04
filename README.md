# 🚀 Автотесты для сайта СТРОНГТИМ (strongteam.tech)

[![Playwright Tests](https://github.com/yarmetal/StrongTeamTest/actions/workflows/playwright.yml/badge.svg?branch=develop)](https://github.com/yarmetal/StrongTeamTest/actions/workflows/playwright.yml)

Добро пожаловать в репозиторий с автотестами для сайта [strongteam.tech](https://strongteam.tech).  
Проект создан в учебных целях, но полностью повторяет структуру реального коммерческого проекта по автоматизации тестирования.

## 📋 Что это за проект?

Это **фреймворк для автоматизированного тестирования** веб-сайта, написанный на **JavaScript** с использованием **Playwright**.  
Здесь есть всё: от тест-плана и тест-кейсов до готовых автотестов, отчётов и CI (непрерывной интеграции). Проект покрывает не только главную страницу, но и навигацию по всем разделам сайта (Услуги, О нас, Работа у нас, Вакансии, Контакты).

## 🛠 Технологии

* **JavaScript** — язык программирования
* **Playwright** — инструмент для автотестов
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
│   ├── homepage.spec.js             # TC-01…TC-04, TC-07
│   ├── extra.spec.js                # TC-05, TC-06
│   ├── clicks.spec.js               # TC-08…TC-10
│   ├── negative.spec.js             # TC-11, TC-12
│   └── navigation.spec.js           # TC-13…TC-16 (переходы по меню)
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

В проекте **30 тестов** (15 тест-кейсов × 2 браузерных профиля: ПК и мобильный).  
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

### Итого по результатам запуска

* ✅ **22 теста** проходят
* ⏭️ **8 тестов** пропускаются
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
| `npm test` | Запускает тесты в фоне |
| `npm run test:headed` | С видимым окном браузера |
| `npm run test:ui` | UI-режим Playwright |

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

При падении теста Playwright автоматически сохраняет скриншот в папку `test-results/`.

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

## 🎯 Чему я научился

* ✅ Тест-план, сценарии, тест-кейсы
* ✅ Playwright (селекторы, клики, проверки)
* ✅ Page Object Model (POM)
* ✅ Позитивные и негативные тесты
* ✅ Два браузерных профиля (Desktop и Mobile)
* ✅ Тестирование одностраничных приложений (скролл к блокам)
* ✅ Allure и HTML-отчёты
* ✅ CI (GitHub Actions)
* ✅ Git и GitHub

---

### 👤 Автор
**Игорь (yarmetal)** — начинающий QA Automation Engineer.

⭐ *Если проект был полезен — поставь звёздочку на GitHub!*

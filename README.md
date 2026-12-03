# Astro Barbershop — Барбершоп «Бородинский»

Учебный многостраничный сайт барбершопа на Astro. Проект демонстрирует перенос интерфейса в компонентную архитектуру, статическую генерацию страниц и интерактивность на TypeScript без отдельного SPA-фреймворка.

[Live Demo](https://scintillating-bonbon-0fa57e.netlify.app/) · [Каталог](https://scintillating-bonbon-0fa57e.netlify.app/catalog/) · [Развёртывание](docs/publication.md)

[![Главная Astro Barbershop с логотипом и преимуществами услуг](docs/screenshots/home.webp)](docs/screenshots/home.webp)

[Каталог товаров](docs/screenshots/catalog.webp) · [Галерея](docs/screenshots/gallery.webp)

Кадры сняты в Chrome на опубликованной версии `fb379d6`.

## Что реализовано

- Главная страница с преимуществами, услугами, контактами и формой записи.
- Каталог с карточками товаров, элементами фильтрации, сортировки и пагинации.
- Переиспользуемый layout с общей шапкой, подвалом, метаданными и клиентской навигацией Astro.
- Фотогалерея на Embla Carousel с кнопками, индикаторами и обработкой клавиш-стрелок.
- Форма записи с маской телефона, валидацией и состоянием отправки (имитация записи без реального backend).
- Оптимизация изображений через Astro Assets, локальные шрифты, компонентные стили и CSS Grid / Flexbox.

## Технологии

Astro 6, TypeScript, HTML, CSS, Embla Carousel, ESLint, Stylelint, Prettier.

## Архитектура

| Каталог | Назначение |
| --- | --- |
| `src/pages/` | Маршруты главной и каталога |
| `src/layouts/` | Общий BaseLayout, метаданные и навигация |
| `src/components/` | Галерея, форма записи, шапка, модальное окно и иконки |
| `src/data/` | Типизированные данные услуг, товаров, галереи и сайта |
| `src/styles/` | Общие стили |
| `src/assets/`, `public/` | Изображения и статические ресурсы |

## Локальный запуск

Требуется Node.js 22.12 или новее.

```bash
git clone https://github.com/zarram89/htmlacademy-astro-01-barbershop.git
cd htmlacademy-astro-01-barbershop
npm ci
npm run dev
```

Обычно сервер разработки доступен по адресу `http://localhost:4321`.

```bash
npm run build
npm run preview
```

Production-сборка создаётся в `dist/`. Также предусмотрены команды `npm run check`, `npm run lint`, `npm run lint:css` и `npm run format:check`.

## Публикация

[Инструкция развёртывания](docs/publication.md) описывает действующую публикацию Netlify и проверенные сценарии.

## Ограничения

Проект учебный: каталог демонстрирует интерфейс фильтрации и сортировки, но не полноценный интернет-магазин; запись имитируется на клиенте. 3 декабря 2026 года в Chrome проверены главная, каталог, переключение фотографий и валидация записи. Корректные синтетические данные вызвали локальное сообщение об успешной имитации записи.

## Авторство

Работа в рамках обучения HTML Academy. Оригинальный дизайн и история разработки сохранены. [Исходный README с памяткой по настройке Astro](https://github.com/zarram89/htmlacademy-astro-01-barbershop/blob/9838931d631e5db3efa8e3d084a3bffc053106aa/README.md).

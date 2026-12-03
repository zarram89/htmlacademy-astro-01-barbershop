# Публикация Astro Barbershop

## Netlify

Действующий [Live Demo](https://scintillating-bonbon-0fa57e.netlify.app/) размещён в корне сайта на Netlify. Проект связан с `zarram89/htmlacademy-astro-01-barbershop`. В интерфейсе используются абсолютные пути к ресурсам.

[Проверенный deploy из master@fb379d6](https://app.netlify.com/projects/scintillating-bonbon-0fa57e/deploys/6b1156d4e5b2db1af0f7ec05)

| Настройка | Значение |
| --- | --- |
| Production branch | `master` |
| Base directory | корень репозитория |
| Build command | `npm run build` |
| Publish directory | `dist` |
| Node.js | 22.12 или новее (например, 22) |

Проверены главная, прямой URL каталога с шестью карточками, переключение галереи Embla, отклонение пустых полей и клиентское подтверждение формы с синтетическими значениями. Запросов на запись не было.

Значения `site` и `SITE.url` указывают на действующий домен Netlify. Они используются как базовый адрес Astro и при формировании Open Graph URL.

## GitHub About

- Description: Учебный многостраничный сайт барбершопа на Astro и TypeScript: компоненты, каталог, галерея и формы.
- Website: https://scintillating-bonbon-0fa57e.netlify.app/
- Topics: `astro`, `typescript`, `html`, `css`, `component-architecture`, `static-site`, `embla-carousel`, `html-academy`.

Production-сборка прошла на Node.js 22.23.5. [Главная](screenshots/home.webp) · [Каталог](screenshots/catalog.webp) · [Галерея](screenshots/gallery.webp)

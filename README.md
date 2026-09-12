# Рауан Абулханов — портфолио

Экспериментальный одностраничный сайт-портфолио. Next.js 14 (App Router) + TypeScript + Tailwind CSS + framer-motion + Lenis.

## Стек

- **Next.js 14** (App Router, статическая генерация)
- **TypeScript**
- **Tailwind CSS** — токены дизайна в `tailwind.config.ts`
- **framer-motion** — анимации появления, преloader, мобильное меню
- **lenis** — плавный скролл (отключается при `prefers-reduced-motion`)
- **next/font/local** — шрифты `Unbounded` (дисплей) + `Manrope` (текст) самохостятся из `app/fonts/*.ttf`, без обращения к Google Fonts на этапе сборки

Без внешних CMS, БД или API. Все тексты — в `lib/i18n/translations.ts`.

## Локальный запуск

```bash
npm install
npm run dev       # http://localhost:3000
```

## Продакшн-сборка

```bash
npm install
npm run build
npm run start
```

Шрифты лежат прямо в репозитории (`app/fonts/Unbounded.ttf`, `app/fonts/Manrope.ttf`), поэтому сборка не обращается к `fonts.googleapis.com` / `fonts.gstatic.com` и не зависит от того, доступны ли они на вашей сети/провайдере/антивирусе.

## Деплой на Vercel + GitHub

1. Создайте репозиторий на GitHub и запушьте туда содержимое этой папки:
   ```bash
   git init
   git add .
   git commit -m "init"
   git branch -M main
   git remote add origin <ссылка-на-ваш-репозиторий>
   git push -u origin main
   ```
2. Зайдите на [vercel.com](https://vercel.com), нажмите **New Project**, выберите репозиторий.
3. Framework Preset — Vercel определит **Next.js** автоматически. Никаких дополнительных переменных окружения не требуется.
4. Нажмите **Deploy**.
5. После первого деплоя подключите свой домен: Project → **Settings → Domains** → добавьте домен и настройте DNS (A/CNAME записи, которые покажет Vercel).

## Структура проекта

```
app/            — layout, страница, глобальные стили
components/     — все секции и интерактивные элементы (Hero, About, Works, Contact,
                  Header, Footer, Preloader, CustomCursor, SmoothScroll, Marquee)
lib/i18n/       — переводы (ru/en) и React-контекст языка
public/         — robots.txt, sitemap.xml, favicon.svg, avatar.svg, og-image.svg
```

## Чеклист перед деплоем

Обязательно замените/проверьте перед публикацией:

- [ ] **Домен** — сейчас во всех метатегах, JSON-LD, `robots.txt`, `sitemap.xml` и OG-разметке захардкожен `https://rauan-abulkhanov.vercel.app`. Замените на реальный домен во всех этих файлах (проще всего — глобальный поиск `rauan-abulkhanov.vercel.app` и замена).
- [ ] **Фото** — `public/avatar.svg` и `public/og-image.svg` сейчас SVG-заглушки (по ТЗ). Замените на реальное фото/скриншот, когда будет готово, и обновите ссылку в `openGraph.images` / `twitter.images` в `app/layout.tsx` (либо оставьте `.svg`, если решите остаться в графическом стиле).
- [ ] **Превью проектов** — карточки в `components/Works.tsx` сейчас показывают сгенерированные градиентные плашки при наведении (безопасный вариант — живой iframe чужого сайта часто блокируется заголовком `X-Frame-Options` самого хостинга). Если хотите реальные скриншоты — добавьте изображения в `public/works/` и замените `gradients[i]` на `background-image`.
- [ ] **Telegram/YouTube** — проверьте, что `@rauancore` и `@norwiie` актуальны (используются в `Header.tsx`, `Contact.tsx`, `Footer.tsx`, `layout.tsx`).
- [ ] **Google Search Console** — после деплоя добавьте сайт и отправьте `sitemap.xml`.
- [ ] **Lighthouse** — прогоните аудит на проде (после деплоя на реальный домен, не на localhost) — все эффекты уже оптимизированы под 60fps и `prefers-reduced-motion`, но финальные цифры стоит перепроверить с реальными шрифтами и доменом.

## Доступность и производительность

- Кастомный курсор и параллакс-эффекты автоматически отключаются на тач-устройствах и при `prefers-reduced-motion`.
- Видимый фокус клавиатуры не переопределён — стандартные аутлайны браузера сохранены.
- Мобильное меню — полноэкранное, с анимацией раскрытия по `clip-path`.

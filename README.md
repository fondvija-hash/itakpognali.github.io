# VAPE//CULTURE — сайт о вейпинге

Информационный одностраничный сайт о вейпинге: типы устройств, состав жидкостей,
история, мифы и правда, правила безопасности. Сайт полностью на русском языке
и имеет шлюз подтверждения возраста 18+.

## Стек

- **React 19** + **Vite 7**
- **Tailwind CSS 4**
- Canvas-анимация пара (без внешних библиотек)
- Google Fonts: Unbounded + Manrope (кириллица)

## Запуск локально

```bash
npm install
npm run dev
```

Сборка для продакшена:

```bash
npm run build -- --base=./
```

## Деплой на GitHub Pages (пошагово)

1. **Создайте репозиторий** на GitHub и запушьте этот проект:

   ```bash
   git init
   git add .
   git commit -m "vape culture site"
   git branch -M main
   git remote add origin https://github.com/ВАШ_ЛОГИН/ИМЯ_РЕПО.git
   git push -u origin main
   ```

2. **Включите Pages через Actions:**
   в репозитории откройте **Settings → Pages** и в блоке *Build and deployment*
   выберите **Source: GitHub Actions**.

3. **Готово.** При каждом пуше в ветку `main` workflow `.github/workflows/deploy.yml`
   соберёт сайт и опубликует его по адресу:

   ```
   https://ВАШ_ЛОГИН.github.io/ИМЯ_РЕПО/
   ```

   Первый деплой запускается автоматически после включения Pages;
   также его можно запустить вручную: вкладка **Actions → Deploy to GitHub Pages → Run workflow**.

### Важные детали

- Workflow собирает проект с флагом `--base=./` — все пути к ассетам становятся
  **относительными**, поэтому сайт корректно работает из подкаталога репозитория
  (`username.github.io/repo/`), а не только из корня домена.
- Если вы используете **пользовательский домен** (`username.github.io` без подкаталога
  или кастомный домен), флаг можно убрать: `npm run build`.

## Структура проекта

```
src/
  components/     # AgeGate, Navbar, Hero, Marquee, Stats,
                  # Timeline, Devices, Liquids, Myths, Safety, Faq, Footer
  hooks/          # useInView, useCounter
  assets/         # изображения (генерация AI, неон-стиль)
.github/
  workflows/
    deploy.yml    # CI/CD для GitHub Pages
```

## Дисклеймер

Проект носит **исключительно информационный характер**: это не реклама табачной
или никотинсодержащей продукции и не медицинская рекомендация. Материалы
предназначены только для совершеннолетней аудитории (18+).

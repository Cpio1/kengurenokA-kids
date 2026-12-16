# Кенгуренок-А — сайт детского сада

Next.js (статический экспорт), TypeScript, Tailwind CSS, Framer Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # готовый сайт в папке out/
```

## Как добавить материалы

| Что | Куда |
| --- | --- |
| Фото | JPG, PNG или WebP в `public/gallery`. Сайт сам сожмёт их при сборке. Порядок — по имени файла. HEIC с iPhone сначала сохраните как JPG |
| Видео | MP4 или WebM в `public/gallery`. Картинка-обложка — файл с тем же именем: `tour.mp4` + `tour.jpg` |
| Подписи к фото | `public/gallery/captions.json`: `{"01.jpg": {"kk": "…", "ru": "…"}}` (необязательно) |
| Документы | PDF в `public/documents` и строка в `src/lib/documents.ts`. Там же можно указать внешнюю ссылку |
| Меню питания | PDF в `public/documents` и путь в `src/lib/menu.ts` |
| Тексты | `src/lib/i18n.ts` — обе языковые версии |
| Телефон, соцсети, карта | `src/lib/site.ts` |

## Публикация на GitHub Pages

1. Создайте репозиторий и отправьте код в ветку `main`.
2. В репозитории: Settings → Pages → Source → **GitHub Actions**.

Дальше сайт обновляется сам при каждом push. Подпапка (`basePath`) и адрес для SEO подставляются автоматически.

## Лицензии изображений

- Кенгурёнок и мама-кенгуру: [Openclipart 334711](https://openclipart.org/detail/334711) и [297988](https://openclipart.org/detail/297988), CC0 (общественное достояние).
- Иконки: [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji), лицензия MIT — текст в `public/illustrations/LICENSE-fluent-emoji.txt`.
- Шрифты: Shantell Sans и Nunito, SIL Open Font License.

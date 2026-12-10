# Лендинг студии автодетейлинга (GitHub Pages)

Быстрый статический лендинг под трафик из **Яндекс.Директа** без шага сборки (`HTML5 + CSS3 + ES Modules`).

## Как менять контакты, цены и акции (без программирования)

1. Откройте файл [`content.json`](./content.json) прямо в веб-интерфейсе GitHub (иконка карандаша `Edit this file`).
2. Поправьте нужные значения:
   - `studio.name`, `studio.address`, `studio.phoneDisplay`, `studio.phoneRaw`
   - `studio.telegramUsername` (без `@`), `studio.whatsappPhone` (только цифры, начиная с `7`)
   - `analytics.yandexMetrikaId` — номер счётчика Яндекс.Метрики (цели `form_submit`, `quiz_complete`, `click_phone`, `click_tg`, `click_wa` срабатывают автоматически)
   - `forms.endpointUrl` или `forms.web3FormsAccessKey` — куда отправлять заявки с форм
   - `services` и `riskPackages` — цены и тексты услуг
3. Нажмите `Commit changes` — через ~30–60 секунд GitHub Pages автоматически обновит сайт из ветки `main`.

## Замена фотографий на живые фото бокса

Замените файлы в папке [`images/`](./images), сохранив имена:
- `hero-car.jpg` — авто на главном экране
- `service-ppf.jpg`, `service-polish.jpg`, `service-ceramic.jpg`, `service-interior.jpg` — фото 4 ключевых услуг
- `case-before.jpg` и `case-after.jpg` — пара для слайдера «До / После»

## Запуск локально

```bash
python -m http.server 8080
```

После запуска откройте `http://localhost:8080`.

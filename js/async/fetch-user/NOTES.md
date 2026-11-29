# Fetch User

## Задача
Запрос пользователя по id с обработкой ошибок.

## Идея
`await fetch` → проверить `ok` → `json()` → try/catch/finally.

## Подводные камни
- `fetch` не кидает на 404 — нужен `response.ok`.
- Сеть/CORS — отдельный catch.

# Promises Basics

## Задача
wait / последовательный async / обработка reject.

## Идея
`async/await` + `try/catch` вокруг промисов.

## Подводные камни
- Без `await` ошибка из Promise не попадёт в try/catch.
- `finally` — для кода «всегда после запроса».

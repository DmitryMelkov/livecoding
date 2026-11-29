# then → async/await

## Задача
Переписать Promise-цепочку на async/await.

## Идея
Каждый `.then` → `await`, `.catch` → `try/catch`.

## Подводные камни
- Не забыть `return` данных из async-функции.
- Проверка `response.ok` часто отсутствует в «старом» then-коде.

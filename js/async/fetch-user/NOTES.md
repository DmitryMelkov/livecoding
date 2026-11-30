# Fetch User

## Задача
`getUser(id)`: запрос к API, вернуть данные, обработать ошибки.

## Как решать

1. `try { ... } catch { ... } finally { ... }`
2. `const response = await fetch(url)`
3. Если `!response.ok` → `throw new Error(...)` (fetch сам по себе 404 не кидает!)
4. `const data = await response.json()`
5. `return data`
6. В catch — залогировать / вернуть null
7. finally — «запрос завершён» (опционально)

## Пример на пальцах

id=1 → ok → объект пользователя.  
id=999 / сеть упала → catch → null + лог.

## Подводные камни
- `response.ok` обязателен.
- Два await: на fetch и на json().

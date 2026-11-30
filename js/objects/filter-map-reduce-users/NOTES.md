# Filter / Map / Reduce Users

## Задача
Типичный фронтовый пайплайн:
1. Только `active`
2. Sort по age
3. В строки `"Name (age)"`
4. Сумма age активных (reduce)
5. Group-by по active

## Как решать

```js
arr.filter((u) => u.active)
   .sort((a, b) => a.age - b.age)
   .map((u) => `${u.name} (${u.age})`)

arr.filter((u) => u.active)
   .reduce((acc, u) => acc + u.age, 0)
```

Group-by объектом:
```js
if (!grouped[key]) grouped[key] = [];
grouped[key].push(user);
```

## Пример на пальцах

Alice 25✓, Bob 30✗, Charlie 35✓, Dave 20✓  
→ `['Dave (20)', 'Alice (25)', 'Charlie (35)']`, сумма age 80.

## Подводные камни
- `sort` мутирует — после `filter` это копия, ок.
- `reduce` — не забудь `0` в конце.

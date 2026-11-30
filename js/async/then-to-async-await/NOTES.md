# then → async/await

## Задача
Переписать цепочку `.then().catch()` на `async/await`.

## Как решать (перевод 1-в-1)

| then-стиль | async/await |
|---|---|
| `.then(r => r.json())` | `const data = await response.json()` |
| следующий `.then(data => …)` | следующий код после await |
| `.catch(err => …)` | `catch (err) { … }` |
| — | можно добавить `finally` |

```js
async function getData() {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('http error');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
  }
}
```

## Подводные камни
- Не забудь `return` из async-функции.
- Проверка `ok` часто забыта в старом then-коде — добавь при переписывании.

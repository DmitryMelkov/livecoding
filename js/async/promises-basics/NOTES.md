# Promises Basics

## Задача
1. `wait(ms)` — промис, который resolve через ms.  
2. `sequentialCount` — 1, потом 2, потом 3 с паузами.  
3. `failAfter` + `safeCall` с try/catch.

## Как решать

### wait
```js
new Promise((resolve) => setTimeout(resolve, ms))
```

### Последовательность
```js
await wait(1000); console.log(1);
await wait(1000); console.log(2);
```
Без await всё стартует сразу параллельно.

### Ошибки
```js
try {
  await failAfter(3000);
} catch (e) {
  console.log(e);
}
```

## Пример на пальцах

`sequentialCount`: секунда → 1 → секунда → 2 → секунда → 3.

## Подводные камни
- Без `await` reject не поймается обычным try/catch.
- `finally` — код «всегда после» (лоадер выключить и т.п.).

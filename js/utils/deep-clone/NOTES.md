# Deep Clone

## Задача
Полная копия объекта/массива со всеми вложенностями (не shared-ссылки).

## Как решать (рекурсия)

1. Если `null` или не object → верни как есть (примитив).
2. Если массив → `arr.map(item => deepClone(item))`.
3. Если объект → новый объект из entries, каждое value через `deepClone`.

```js
Object.fromEntries(
  Object.entries(obj).map(([k, v]) => [k, deepClone(v)])
)
```

## Пример на пальцах

`{ a: 1, b: { c: [2] } }`  
копия: меняешь `copy.b.c` — `original.b.c` не меняется.

## Подводные камни
- `{...obj}` / `Object.assign` — **shallow**, вложенное общее.
- Не покрывает Date, Map, Set, функции, циклы.
- Альтернативы: `structuredClone`, `JSON.parse(JSON.stringify)` (теряет Date/undefined/…).

# Invert Object

## Задача
Ключи ↔ значения: `{ a: '1', b: '2' }` → `{ '1': 'a', '2': 'b' }`.

## Как решать

1. Пустой `newObj = {}`.
2. `for (const key in obj)` (или `Object.keys`):
   - `value = obj[key]`
   - `newObj[value] = key`
3. Верни `newObj`.

## Пример на пальцах

`{ name: 'Ivan', age: '25' }` → `{ Ivan: 'name', '25': 'age' }`.

## Подводные камни
- Одинаковые values перезапишут друг друга.
- Value должен быть валидным ключом (строка/число).

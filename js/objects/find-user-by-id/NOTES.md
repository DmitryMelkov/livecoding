# Find User By Id

## Задача
Найти объект пользователя по `id`.

## Как решать

```js
arr.find((person) => person.id === id)
```

Через `for`: как только `arr[i].id === id` → `return arr[i]`.  
Не нашёл → `null` / `undefined`.

## Пример на пальцах

users id 1,2,3; ищем 2 → `{ id: 2, name: 'Anna' }`.

## Подводные камни
- `find` → `undefined`, если нет; часто на собесе ждут `null`.
- `filter` вернёт массив — для одного элемента бери `find`.

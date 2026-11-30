# String Methods Drill

## Задача
На одной строке отработать API:
- сколько раз слово (без регистра)
- replace
- reverse
- startsWith / endsWith

## Как решать

```js
const text = 'JavaScript is awesome! JavaScript is powerful!';

// count (без регистра)
text.toLowerCase().split('javascript').length - 1  // 2

// replace
text.replaceAll('JavaScript', 'TypeScript')

// reverse
text.split('').reverse().join('')

// границы
text.startsWith('Java')  // true
text.endsWith('ful!')    // true
```

Трюк count: split по слову даёт N+1 кусков, если слово встретилось N раз.

## Сложность
- O(n) на операцию

## Подводные камни
- `replace` без `/g` / `replaceAll` заменит только первое.
- Знать методы наизусть — частый блок на фронт-собесах.

# Livecoding — подготовка к собесам (Frontend)

Как пользоваться: открыл папку задачи → прочитал `NOTES.md` → вспомнил подход → при необходимости глянул `solution.js`.

Порядок подготовки:

1. [`js/HOW-TO-PRACTICE.md`](js/HOW-TO-PRACTICE.md) — как учить шаблоны + недельный план
2. [`patterns/common-patterns.md`](patterns/common-patterns.md) — шпаргалка паттернов (алго)
3. [`js/`](js/) — обычный JS для фронт-собесов
4. [`algorithms/`](algorithms/) — алгоритмическая сессия

В **каждой** задаче (`js/` и `algorithms/`) в `NOTES.md`: как решать пошагово + пример на пальцах.

Фреймворки (React / Vue / Angular) пока не заведены — добавим отдельными папками, когда появятся задачи.

---

## js/ — фундамент

### arrays/
| Задача | Папка |
| --- | --- |
| Sum | [sum](js/arrays/sum/) |
| Max | [max](js/arrays/max/) |
| FizzBuzz | [fizzbuzz](js/arrays/fizzbuzz/) |
| Map / Filter | [map-filter-basics](js/arrays/map-filter-basics/) |
| Count occurrences | [count-occurrences](js/arrays/count-occurrences/) |
| Unique / first duplicate | [unique](js/arrays/unique/) |
| Flatten (1 level) | [flatten](js/arrays/flatten/) |
| Set intersection / difference | [set-intersection-difference](js/arrays/set-intersection-difference/) |
| Unique + sum + parity | [unique-sum-group-parity](js/arrays/unique-sum-group-parity/) |
| Is similar (arrays match) | [is-similar](js/arrays/is-similar/) |

### strings/
| Задача | Папка |
| --- | --- |
| Capitalize | [capitalize](js/strings/capitalize/) |
| Reverse string | [reverse-string](js/strings/reverse-string/) |
| Count vowels | [count-vowels](js/strings/count-vowels/) |
| String methods drill | [string-methods-drill](js/strings/string-methods-drill/) |
| Unique words | [unique-words](js/strings/unique-words/) |

### objects/
| Задача | Папка |
| --- | --- |
| Invert object | [invert](js/objects/invert/) |
| Filter / map / reduce users | [filter-map-reduce-users](js/objects/filter-map-reduce-users/) |
| Get adults | [get-adults](js/objects/get-adults/) |
| Find by id | [find-user-by-id](js/objects/find-user-by-id/) |
| Group by Map | [group-students-by-map](js/objects/group-students-by-map/) |

### async/
| Задача | Папка |
| --- | --- |
| Timers | [timers](js/async/timers/) |
| Promises basics | [promises-basics](js/async/promises-basics/) |
| Fetch user | [fetch-user](js/async/fetch-user/) |
| then → async/await | [then-to-async-await](js/async/then-to-async-await/) |

### utils/
| Задача | Папка |
| --- | --- |
| Debounce | [debounce](js/utils/debounce/) |
| Throttle | [throttle](js/utils/throttle/) |
| Deep clone | [deep-clone](js/utils/deep-clone/) |
| Curry sum | [curry-sum](js/utils/curry-sum/) |

---

## algorithms/ — алгоритмическая сессия

В каждой папке `NOTES.md` — пошагово **как решать** + пример на пальцах (без гугла).  
Сначала читай NOTES, потом пиши в `train.js` / смотри `solution.js`.

### searching/
- [linear-search](algorithms/searching/linear-search/)
- [binary-search](algorithms/searching/binary-search/)

### sorting/
- [selection-sort](algorithms/sorting/selection-sort/)
- [quick-sort](algorithms/sorting/quick-sort/)

### hash-map/
- [two-sum](algorithms/hash-map/two-sum/)
- [contains-duplicate](algorithms/hash-map/contains-duplicate/)
- [valid-anagram](algorithms/hash-map/valid-anagram/)
- [single-number](algorithms/hash-map/single-number/)
- [count-words](algorithms/hash-map/count-words/)
- [sort-tickets](algorithms/hash-map/sort-tickets/)

### two-pointers/
- [move-zeroes](algorithms/two-pointers/move-zeroes/)
- [remove-duplicates](algorithms/two-pointers/remove-duplicates/)
- [valid-palindrome](algorithms/two-pointers/valid-palindrome/)

### sliding-window/
- [max-average-subarray](algorithms/sliding-window/max-average-subarray/)

### stack/
- [valid-parentheses](algorithms/stack/valid-parentheses/)

### recursion/
- [flat](algorithms/recursion/flat/)
- [recursive-sum](algorithms/recursion/recursive-sum/)

### greedy/
- [max-profit](algorithms/greedy/max-profit/)
- [maximum-wealth](algorithms/greedy/maximum-wealth/)

---

## Формат папки задачи

```
two-sum/
  NOTES.md      ← шпаргалка: идея, сложность, подводные камни
  solution.js   ← условие + код (несколько подходов, если есть)
```

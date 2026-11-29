# Timers (setTimeout)

## Задача
Отложенный лог и countdown через setTimeout.

## Идея
Планируем N таймеров с нарастающей задержкой.

## Подводные камни
- Замыкание в цикле: здесь используем `i` из `let` — ок.
- Альтернатива countdown: рекурсивный setTimeout / setInterval + clear.

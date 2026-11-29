// debounce: вызвать func только спустя delay после последнего вызова

function debounce(func, delay) {
  let timerId;
  return function (...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => func.apply(this, args), delay);
  };
}

let counter = 0;
function increment() {
  counter++;
  console.log('Counter увеличен:', counter);
}

const debouncedIncrement = debounce(increment, 2000);
debouncedIncrement();
debouncedIncrement();
debouncedIncrement();
// increment выполнится один раз — через 2с после последнего вызова

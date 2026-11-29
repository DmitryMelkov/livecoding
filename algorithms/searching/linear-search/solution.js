// Линейный поиск: индекс элемента / все индексы

const numbers = [45, 23, 87, 12, 67, 34, 99, 56, 34, 78, 3, 99];

const linearSearch = (arr, item) => {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === item) return i;
  }
  return null;
};

const linearSearchAll = (arr, item) => {
  const indices = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === item) indices.push(i);
  }
  return indices;
};

console.log(linearSearch(numbers, 23));
console.log(linearSearchAll(numbers, 99));

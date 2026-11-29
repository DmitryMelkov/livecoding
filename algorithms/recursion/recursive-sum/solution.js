// Сумма массива через рекурсию

const sum = (arr) => {
  if (arr.length === 1) return arr[0];
  return arr[0] + sum(arr.slice(1));
};

console.log(sum([2, 4, 6, 8, 11, 3, 6]));

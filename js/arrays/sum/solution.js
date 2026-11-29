// Напиши функцию sum(arr), которая возвращает сумму всех чисел в массиве.

const sum = (arr) => {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total = total + arr[i];
  }
  return total;
};

const sumReduce = (arr) => arr.reduce((acc, num) => acc + num, 0);

console.log(sum([1, 2, 3]));
console.log(sumReduce([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));

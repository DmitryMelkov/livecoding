// Напиши функцию max(arr), которая возвращает максимальное число в массиве.

const max = (arr) => {
  let maxVal = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > maxVal) {
      maxVal = arr[i];
    }
  }
  return maxVal;
};

console.log(max([1, 2, 3]));

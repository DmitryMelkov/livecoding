// double(arr) — каждый элемент * 2
// getEven(arr) — только чётные

const double = (arr) => arr.map((num) => num * 2);

const getEven = (arr) => arr.filter((num) => num % 2 === 0);

const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(double(nums));
console.log(getEven(nums));

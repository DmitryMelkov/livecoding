// Уникальные значения, сумма уникальных, max/min через цикл, группировка even/odd

const numbers = [1, 2, 2, 3, 4, 4, 4, 5, 1, 6, 7, 7, 8];

const analyzeNumbers = (arr) => {
  const unique = [];
  const seen = new Set();

  for (let i = 0; i < arr.length; i++) {
    if (!seen.has(arr[i])) {
      seen.add(arr[i]);
      unique.push(arr[i]);
    }
  }

  const sumUnique = unique.reduce((acc, num) => acc + num, 0);

  let max = arr[0];
  let min = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
    if (arr[i] < min) min = arr[i];
  }

  const grouped = { even: [], odd: [] };
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) grouped.even.push(arr[i]);
    else grouped.odd.push(arr[i]);
  }

  return { unique, sumUnique, max, min, grouped };
};

console.log(analyzeNumbers(numbers));

// Уникальные значения, сумма уникальных, max/min через цикл, группировка even/odd

const numbers = [1, 2, 2, 3, 4, 4, 4, 5, 1, 6, 7, 7, 8];

const func = (arr) => {
  const unique = [];
  const seen = new Set();

  // уникальные значения
  for (let i = 0; i < arr.length; i++) {
    if (!seen.has(arr[i])) {
      seen.add(arr[i]);
      unique.push(arr[i]);
    }
  }

  // сумма уникальных
  const sumUnique = unique.reduce((acc, unique) => acc + unique, 0);

  // max/min
  let maxNum = arr[0];
  let minNum = arr[0];

  for (let i = 0; i < arr.length; i++) {
    if (maxNum > arr[i]) {
      maxNum = arr[i];
    }

    if (minNum < arr[i]) {
      minNum = arr[i];
    }
  }

  // группировка по чет/нечет
  const grouped = { even: [], odd: [] };

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      grouped.even.push(arr[i]);
    } else {
      grouped.odd.push(arr[i]);
    }
  }

  return { unique, sumUnique, maxNum, minNum, grouped };
};

console.log(func(numbers));

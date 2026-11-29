// Плоский массив любой вложенности

const flat = (arr) => {
  let result = [];
  for (const item of arr) {
    if (Array.isArray(item)) {
      result = result.concat(flat(item));
    } else {
      result.push(item);
    }
  }
  return result;
};

console.log(flat([1, [2, [3, [4]], 5]])); // [1, 2, 3, 4, 5]

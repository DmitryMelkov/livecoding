// Каждый элемент встречается дважды, кроме одного — найти его

const singleNumber = (array) => {
  const seen = new Set();
  for (let i = 0; i < array.length; i++) {
    if (seen.has(array[i])) {
      seen.delete(array[i]);
    } else {
      seen.add(array[i]);
    }
  }
  return Array.from(seen)[0];
};

// Альтернатива: XOR всех чисел → останется одиночка
const singleNumberXor = (arr) => arr.reduce((acc, n) => acc ^ n, 0);

console.log(singleNumber([4, 1, 2, 1, 2])); // 4
console.log(singleNumberXor([4, 1, 2, 1, 2])); // 4

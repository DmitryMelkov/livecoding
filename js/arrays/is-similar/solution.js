// Задача. Проверить, совпадают ли массивы чисел (порядок не важен, частоты важны).
// isSimilar([0,1,2], [2,1,0]) === true
// isSimilar([0,1], [2,1,0]) === false
// isSimilar([0,5,1], [0,1,5]) === true

// через sort — проще написать на livecoding
const isSimilarSort = (arr1, arr2) => {
  if (arr1.length !== arr2.length) return false;

  const a = [...arr1].sort((x, y) => x - y);
  const b = [...arr2].sort((x, y) => x - y);

  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
};

// через Map — O(n), тот же паттерн что count-occurrences / anagram
const isSimilarMap = (arr1, arr2) => {
  if (arr1.length !== arr2.length) return false;

  const count = new Map();
  for (let i = 0; i < arr1.length; i++) {
    count.set(arr1[i], (count.get(arr1[i]) || 0) + 1);
  }

  for (let i = 0; i < arr2.length; i++) {
    if (!count.has(arr2[i]) || count.get(arr2[i]) === 0) return false;
    count.set(arr2[i], count.get(arr2[i]) - 1);
  }

  return true;
};

console.log(isSimilarSort([0, 1, 2], [2, 1, 0])); // true
console.log(isSimilarSort([0, 1], [2, 1, 0])); // false
console.log(isSimilarSort([0, 5, 1], [0, 1, 5])); // true
console.log(isSimilarMap([1, 1, 2], [1, 2, 2])); // false
console.log(isSimilarMap([1, 2, 1], [1, 1, 2])); // true

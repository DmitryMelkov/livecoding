// Задача. Проверить, совпадают ли массивы чисел.
// isSimilar([0,1,2], [2,1,0]) === true
// isSimilar([0,1], [2,1,0]) === false
// isSimilar([0,5,1], [0,1,5]) === true

function isSimilar(arr1, arr2) {
  if (arr1.length !== arr2.length) return false

  const sortArr1 = arr1.sort((a, b) => a - b);
  const sortArr2 = arr1.sort((a, b) => a - b);

  return sortArr1.every((num, index) => num === sortArr2[index])
}

console.log(isSimilar([0, 1, 2], [2, 1, 0]));
console.log(isSimilar([0, 1], [2, 1, 0]));
console.log(isSimilar([0, 5, 1], [0, 1, 5]));

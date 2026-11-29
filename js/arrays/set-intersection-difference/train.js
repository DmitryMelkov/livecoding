// Пересечение: элементы, которые есть в обоих массивах → [4, 5]
// Разность: есть в arr1, нет в arr2 → [1, 2, 3]

const array1 = [1, 2, 3, 4, 5];
const array2 = [4, 5, 6, 7, 8];

const intersectionFunc = (arr1, arr2) => {
  const set1 = new Set(arr1);
  const intersection = [];

  for (let i = 0; i < arr2.length; i++) {
    if (set1.has(arr2[i])) {
      intersection.push(arr2[i]);
    }
  }

  return intersection;
};

console.log(intersectionFunc(array1, array2));

const differenceFunc = (arr1, arr2) => {
  const set2 = new Set(arr2);
  const difference = [];

  for (let i = 0; i < arr1.length; i++) {
    if (!set2.has(arr1[i])) {
      difference.push(arr1[i]);
    }
  }

  return difference;
};

console.log(differenceFunc(array1, array2));

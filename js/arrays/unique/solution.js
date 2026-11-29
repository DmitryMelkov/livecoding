// Вернуть массив уникальных элементов (порядок первого появления).

const getUnique = (arr) => {
  const unique = [];
  const seen = new Set();
  for (let i = 0; i < arr.length; i++) {
    if (!seen.has(arr[i])) {
      seen.add(arr[i]);
      unique.push(arr[i]);
    }
  }
  return unique;
};

const getUniqueShort = (arr) => [...new Set(arr)];

const getUniqueFor = (arr) => {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (!result.includes(arr[i])) {
      result.push(arr[i]);
    }
  }
  return result;
};

// Найти первый дубликат
const findFirstDuplicate = (arr) => {
  const seen = new Set();
  for (let i = 0; i < arr.length; i++) {
    if (seen.has(arr[i])) return arr[i];
    seen.add(arr[i]);
  }
  return undefined;
};

console.log(getUnique([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]));
console.log(findFirstDuplicate(['Алекс', 'Мария', 'Алекс', 'Иван']));

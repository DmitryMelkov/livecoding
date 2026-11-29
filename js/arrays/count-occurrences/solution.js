// countOccurrences(arr) — сколько раз встречается каждый элемент
//
const array = [1, 2, 3, 3, 6, 5, 5, 5, 6, 7, 7, 6, 4, 3, 3, 5, 6, 5, 3, 5, 6, 4, 4, 3];
// пример строк: ['a', 'b', 'a', 'c', 'b', 'a'] → { a: 3, b: 2, c: 1 }

// через объект
const countOccurrences = (arr) => {
  const counts = {};
  for (let i = 0; i < arr.length; i++) {
    const item = arr[i];
    counts[item] = (counts[item] || 0) + 1;
  }
  return counts;
};

// через Map
const countOccurrencesMap = (arr) => {
  const map = new Map();
  for (let i = 0; i < arr.length; i++) {
    if (map.has(arr[i])) {
      map.set(arr[i], map.get(arr[i]) + 1);
    } else {
      map.set(arr[i], 1);
    }
  }
  return map;
};

// короче через Map
const countOccurrencesMapShort = (arr) => {
  const map = new Map();
  for (const item of arr) {
    map.set(item, (map.get(item) || 0) + 1);
  }
  return map;
};

console.log(countOccurrences(array));
console.log(countOccurrencesMap(array));
console.log(countOccurrencesMapShort(['a', 'b', 'a', 'c', 'b', 'a']));

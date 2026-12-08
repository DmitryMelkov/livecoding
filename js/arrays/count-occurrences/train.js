const array = [1, 2, 3, 3, 6, 5, 5, 5, 6, 7, 7, 6, 4, 3, 3, 5, 6, 5, 3, 5, 6, 4, 4, 3];

const countOccurrences = (arr) => {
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

console.log(countOccurrences(array));

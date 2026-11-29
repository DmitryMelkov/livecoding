// true, если какой-то элемент встречается ≥ 2 раз

const containsDuplicate = (arr) => {
  const seen = new Set();
  for (let i = 0; i < arr.length; i++) {
    if (seen.has(arr[i])) return true;
    seen.add(arr[i]);
  }
  return false;
};

const containsDuplicateShort = (arr) => new Set(arr).size !== arr.length;

console.log(containsDuplicate([1, 2, 3, 1])); // true
console.log(containsDuplicate([1, 2, 3, 4])); // false

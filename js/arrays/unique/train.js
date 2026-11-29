const numbers = [1, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6, 7, 8, 8, 8, 8, 9, 10];

const uniqueArr = (arr) => {
  const unique = [];
  const seen = new Set();

  for (let i = 0; i < arr.length; i++) {
    if (!seen.has(arr[i])) {
      seen.add(arr[i])
      unique.push(arr[i]);
    }
  }

  return unique;
};


console.log(uniqueArr(numbers));

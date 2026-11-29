const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const max = (arr) => {
  for (let i = 0; i < arr.length; i++) {
    let max = arr[i];

    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return max;
};

console.log(max(numbers));

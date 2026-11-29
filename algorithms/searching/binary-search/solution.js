// Дан отсортированный массив и target → индекс или -1. O(log n)

const binarySearch = (arr, item) => {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const middle = Math.floor((left + right) / 2);
    if (arr[middle] === item) {
      return middle;
    } else if (arr[middle] < item) {
      left = middle + 1;
    } else {
      right = middle - 1;
    }
  }
  return -1;
};

console.log(binarySearch([-1, 0, 3, 5, 9, 12, 15], 9)); // 4
console.log(binarySearch([1, 3, 5, 7, 9, 11], 4)); // -1


const binarySearch = (arr, item) => {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const middle = Math.floor((left + right) / 2);
    if (arr[middle] === item) {
      return middle;
    } else if(arr[middle] < item) {
      left = middle + 1
    } else {
      right = middle - 1
    }
  }

  return left
}



console.log(binarySearch([-1, 0, 3, 5, 9, 12, 15], 4)); // 4
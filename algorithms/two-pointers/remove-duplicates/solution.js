// Отсортированный массив: удалить дубликаты in-place, вернуть новую длину

const removeDuplicates = (arr) => {
  if (arr.length === 0) return 0;
  let writePos = 1;
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] !== arr[i - 1]) {
      arr[writePos] = arr[i];
      writePos++;
    }
  }
  arr.length = writePos;
  return writePos;
};

const nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4];
console.log(removeDuplicates(nums), nums); // 5, [0,1,2,3,4]

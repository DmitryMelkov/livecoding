// Переместить все 0 в конец, сохранив порядок ненулевых. In-place.

const moveZeroes = (arr) => {
  let writePos = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      const temp = arr[writePos];
      arr[writePos] = arr[i];
      arr[i] = temp;
      writePos++;
    }
  }
  return arr;
};

console.log(moveZeroes([0, 1, 0, 3, 12])); // [1, 3, 12, 0, 0]

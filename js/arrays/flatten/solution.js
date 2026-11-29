// flatten([[1], [2, 3], [4, 5, 6]]) → [1, 2, 3, 4, 5, 6]  (один уровень)

const flatten = (arr) => arr.flat();

const flattenFor = (arr) => {
  const newArr = [];
  for (let i = 0; i < arr.length; i++) {
    const innerArr = arr[i];
    for (let j = 0; j < innerArr.length; j++) {
      newArr.push(innerArr[j]);
    }
  }
  return newArr;
};

console.log(flattenFor([[1], [2, 3], [4, 5, 6]]));

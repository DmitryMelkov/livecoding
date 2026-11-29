const array = [2, 12, 7, 11, 15];


// сложность Оn2 потому что вложенный цикл
const twoSum = (arr, target) => {
  // объясни правильно ли понимаю чт отут получается 2 + 12, 2 + 7, 2 + 11 и тп,
  // затем 12 + 7, 12 + 11 и пока таргет не достигнет?
  //если неправильно то распиши по шагам
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) {
        return [i, j]
      }
    }
  }
};
// On
const twoSumMap = (arr, target) => {
  const map = new Map();

  for (let i = 0; i < arr.length; i++) {
    // тут мы получается каждый раз вычисляем разницу таргет минус текуще значение массива итерации
    const complement = target - arr[i];
    //смотрим есть ли в мапе уже значение от полученной разницы, например 18 - 7 = 11,
    // и тут мы как раз встречаем 11 и сразу выходим из цикла
    if (map.has(complement)) {
      return [map.get(complement), i]
    }
    //устанавливаем в мап
    map.set(arr[i], i)
  }
}

console.log(twoSum(array, 18));
console.log(twoSumMap(array, 18));
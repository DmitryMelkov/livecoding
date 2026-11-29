// fizzBuzz(n): числа от 1 до n, но:
// % 3 → 'Fizz', % 5 → 'Buzz', % 3 и % 5 → 'FizzBuzz'

const fizzBuzz = (arr) => {
  const newArr = [];
  for (let i = 0; i < arr.length; i++) {
    const num = arr[i];
    if (num % 3 === 0 && num % 5 === 0) {
      newArr.push('FizzBuzz');
    } else if (num % 3 === 0) {
      newArr.push('Fizz');
    } else if (num % 5 === 0) {
      newArr.push('Buzz');
    } else {
      newArr.push(num);
    }
  }
  return newArr;
};

console.log(fizzBuzz([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15]));

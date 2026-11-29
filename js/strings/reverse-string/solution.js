// Перевернуть строку

const reverseString = (str) => {
  const chars = [];
  for (let i = str.length - 1; i >= 0; i--) {
    chars.push(str[i]);
  }
  return chars.join('');
};

const reverseStringMethods = (str) => str.split('').reverse().join('');

console.log(reverseString('hello'));
console.log(reverseStringMethods('Hey'));

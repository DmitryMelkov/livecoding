// Подсчитать частоту каждого слова → Map

const countWords = (str) => {
  const words = str.split(' ');
  const map = new Map();
  for (let i = 0; i < words.length; i++) {
    map.set(words[i], (map.get(words[i]) || 0) + 1);
  }
  return map;
};

console.log(countWords('hello world hello'));
console.log(countWords('яблоко банан яблоко апельсин банан яблоко'));

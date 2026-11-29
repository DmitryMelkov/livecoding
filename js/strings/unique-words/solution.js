// Уникальные слова из строки + их количество

const text = 'яблоко банан яблоко апельсин банан яблоко';

const uniqueWords = (str) => {
  const words = str.split(' ');
  const unique = [];
  const seen = new Set();
  for (let i = 0; i < words.length; i++) {
    if (!seen.has(words[i])) {
      seen.add(words[i]);
      unique.push(words[i]);
    }
  }
  return unique;
};

console.log(uniqueWords(text));
console.log(uniqueWords(text).length);

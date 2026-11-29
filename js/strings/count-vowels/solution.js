// Считать гласные в строке (a, e, i, o, u)

const countVowels = (str) => {
  const vowels = ['a', 'i', 'e', 'o', 'u'];
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i].toLowerCase())) {
      count++;
    }
  }
  return count;
};

console.log(countVowels('hello'));

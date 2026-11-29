// Анаграммы: одни и те же символы в другом порядке

const isAnagramSort = (s, t) => {
  if (s.length !== t.length) return false;
  return s.split('').sort().join('') === t.split('').sort().join('');
};

const isAnagramMap = (s, t) => {
  if (s.length !== t.length) return false;
  const count = {};
  for (const char of s) {
    count[char] = (count[char] || 0) + 1;
  }
  for (const char of t) {
    if (!count[char]) return false;
    count[char]--;
  }
  return true;
};

console.log(isAnagramSort('anagram', 'nagaram')); // true
console.log(isAnagramMap('rat', 'car')); // false

// Дана строка. Найди индекс первого неповторяющегося (уникального) символа в ней.
// Если такого символа нет, верни -1.
// firstUniqueChar("leetcode"); // 0 (первый уникальный символ — 'l')
// firstUniqueChar("loveleetcode"); // 2 (первый уникальный — 'v', так как 'l' и 'o' повторяются)
// firstUniqueChar("aabb"); // -1 (все символы повторяются)

const firstUniqueChar = (str) => {
  const map = new Map();

  for (let i = 0; i < str.length; i++) {
    if (map.has(str[i])) {
      map.set(str[i], map.get(str[i]) + 1);
    } else {
      map.set(str[i], 1);
    }
  }

  for (let i = 0; i < str.length; i++) {
    if (map.get(str[i] === 1)) {
      return i;
    }
  }

  return -1;
};

console.log(firstUniqueChar('loveleetcode'));

// Дана строка. Найди символ, который встречается чаще всего, и верни его.
// mostFrequentChar("javascript"); // "a" (встречается 2 раза)
// mostFrequentChar("hello"); // "l" (встречается 2 раза)

const mostFrequentChar = (str) => {
  const map = new Map();

  for (let i = 0; i < str.length; i++) {
    if (map.has(str[i])) {
      map.set(str[i], map.get(str[i]) + 1);
    } else {
      map.set(str[i], 1);
    }
  }

  let maxChar = '';
  let maxCount = 0;

  // Проходимся по всем парам [ключ, значение] в Map
  for (const [char, count] of map) {
    if (count > maxCount) {
      maxCount = count;
      maxChar = char;
    }
  }

  return maxChar;
};

console.log(mostFrequentChar('hello'));

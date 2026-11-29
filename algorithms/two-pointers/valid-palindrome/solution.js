// Палиндром: одинаково слева направо и справа налево
// (упрощённо: без пунктуации / только пробелы)

const isPalindromeMethods = (str) => {
  const cleaned = str.split(' ').join('').toLowerCase();
  return cleaned === cleaned.split('').reverse().join('');
};

const isPalindromeTwoPointers = (str) => {
  const cleaned = str.split(' ').join('').toLowerCase();
  let left = 0;
  let right = cleaned.length - 1;
  while (left < right) {
    if (cleaned[left] !== cleaned[right]) return false;
    left++;
    right--;
  }
  return true;
};

console.log(isPalindromeMethods('поТ о п')); // true
console.log(isPalindromeTwoPointers('А роза упала на лапу Азора')); // зависит от очистки пунктуации
console.log(isPalindromeTwoPointers('Madam')); // true

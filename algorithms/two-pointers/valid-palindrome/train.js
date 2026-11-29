

// если что я врядли запомню регулярки без нее никак?
const isPalindromeMethods = (str) => {
  // поясни для чего сначала разбирать в массив а потом снова собирать в строку
  // пробелы типа убрать? а методом трим нельзя? а ну еще к нижнему регистру привести
  const cleaned = str.toLowerCase().replace(/[\W_]/g, '');
  const reverse = cleaned.split('').reverse().join('')

  return cleaned === reverse
}

const isPalindromeTwoPointers = (str) => {
  const cleaned = str.toLowerCase().replace(/[\W_]/g, '');

  let left = 0;
  let right = cleaned.length - 1;

  while (left < right) {
    if (cleaned[left] !== cleaned[right]) {
      return false;
    }
    left++
    right--
  }

  return true
}

console.log(isPalindromeMethods('А роза упала на лапу Азора'));
console.log(isPalindromeTwoPointers('А роза упала на лапу Азора'));

console.log(isPalindromeMethods('A man, a plan, a canal: Panama'));
console.log(isPalindromeTwoPointers('A man, a plan, a canal: Panama'));
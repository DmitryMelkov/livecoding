// Посчитай "JavaScript" без учёта регистра
// Замени на "TypeScript"
// Разверни строку
// startsWith('Java') / endsWith('ful!')

const text = 'JavaScript is awesome! JavaScript is powerful!';

const count = text.toLowerCase().split('javascript').length - 1;
console.log(count);

const replaced = text.replaceAll('JavaScript', 'TypeScript');
console.log(replaced);

const reversed = text.split('').reverse().join('');
console.log(reversed);

console.log(text.startsWith('Java'));
console.log(text.endsWith('ful!'));

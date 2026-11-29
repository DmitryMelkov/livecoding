// Валидные скобки: (), [], {}

const isValid = (s) => {
  const stack = [];
  const brackets = {
    '(': ')',
    '{': '}',
    '[': ']',
  };

  for (const char of s) {
    if (brackets[char]) {
      stack.push(char);
    } else {
      const last = stack.pop();
      if (brackets[last] !== char) return false;
    }
  }
  return stack.length === 0;
};

console.log(isValid('()[]{}')); // true
console.log(isValid('([)]')); // false
console.log(isValid('{[]}')); // true

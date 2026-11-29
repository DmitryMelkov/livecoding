// capitalize('hello') → 'Hello'

const capitalize = (str) => {
  if (str.length === 0) return '';
  return str[0].toUpperCase() + str.slice(1);
};

console.log(capitalize('sdfsdf'));

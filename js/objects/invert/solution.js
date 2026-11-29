// invert({ a: '1', b: '2' }) → { '1': 'a', '2': 'b' }

const invert = (obj) => {
  const newObj = {};
  for (const key in obj) {
    const value = obj[key];
    newObj[value] = key;
  }
  return newObj;
};

console.log(invert({ name: 'Ivan', age: '25' }));

// Глубокое копирование объекта/массива (без Date/Map/циклических ссылок)

const deepClone = (obj) => {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map((item) => deepClone(item));
  }

  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [key, deepClone(value)]),
  );
};

const original = { a: 1, b: { c: [2, 3] } };
const copy = deepClone(original);
copy.b.c.push(4);
console.log(original.b.c); // [2, 3]
console.log(copy.b.c); // [2, 3, 4]

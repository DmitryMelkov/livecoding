// Активные → сортировка по age → "Name (age)"
// Сумма возрастов активных через reduce
// Группировка по active

const users = [
  { id: 1, name: 'Alice', age: 25, active: true },
  { id: 2, name: 'Bob', age: 30, active: false },
  { id: 3, name: 'Charlie', age: 35, active: true },
  { id: 4, name: 'Dave', age: 20, active: true },
];

const func = (arr) => {
  // Активные → сортировка по age → "Name (age)"
  const active = arr
    .filter((user) => user.active)
    .sort((a, b) => a.age - b.age)
    .map((user) => `${user.name} (${user.age})`);

  // Сумма возрастов активных через reduce
  const sunActiveAge = arr.filter((user) => user.active).reduce((acc, user) => acc + user.age, 0);

  // Группировка по active
  const map = new Map();

  for (let i = 0; i < arr.length; i++) {
    if (map.has(arr[i].active)) {
      map.get(arr[i].active).push(arr[i])
    } else {
      map.set(arr[i].active, [arr[i]])
    }
  }

  return map;
};

console.log(func(users));

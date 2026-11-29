// Активные → сортировка по age → "Name (age)"
// Сумма возрастов активных через reduce
// Группировка по active

const users = [
  { id: 1, name: 'Alice', age: 25, active: true },
  { id: 2, name: 'Bob', age: 30, active: false },
  { id: 3, name: 'Charlie', age: 35, active: true },
  { id: 4, name: 'Dave', age: 20, active: true },
];

const formatActiveUsers = (arr) =>
  arr
    .filter((user) => user.active)
    .sort((a, b) => a.age - b.age)
    .map((user) => `${user.name} (${user.age})`);

const sumActiveAges = (arr) =>
  arr.filter((user) => user.active).reduce((acc, user) => acc + user.age, 0);

const grouped = {};
users.forEach((user) => {
  const key = user.active;
  if (!grouped[key]) grouped[key] = [];
  grouped[key].push(user);
});

console.log(formatActiveUsers(users));
console.log(sumActiveAges(users));
console.log(grouped);

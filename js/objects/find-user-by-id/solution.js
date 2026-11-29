const users = [
  { id: 1, name: 'Ivan' },
  { id: 2, name: 'Anna' },
  { id: 3, name: 'Petr' },
];

const findUserById = (arr, id) => arr.find((person) => person.id === id);

const findUserByIdFor = (arr, id) => {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].id === id) return arr[i];
  }
  return null;
};

console.log(findUserById(users, 2));
console.log(findUserByIdFor(users, 2));

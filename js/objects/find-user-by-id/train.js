const users = [
  { id: 1, name: 'Ivan' },
  { id: 2, name: 'Anna' },
  { id: 3, name: 'Petr' },
];

const findUser = (arr, id) => {
  return arr.find((user) => user.id === id)
}

const findUserFor = (arr, id) => {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].id === id) {
      return arr[i]
    }
  }

  return null
}

console.log(findUserFor(users, 1));

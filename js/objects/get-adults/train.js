// Вернуть имена пользователей с age >= 18

const users = [
  { name: 'Ivan', age: 25 },
  { name: 'Anna', age: 17 },
  { name: 'Petr', age: 30 },
  { name: 'Maria', age: 15 },
];

const getAdults = (arr) => arr.filter((user) => user.age >= 18).map((user) => user.name);

const getAdultsFor = (arr) => {
  const newArr = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i].age >= 18) {
      newArr.push(arr[i].name)
    }
  }

  return newArr
}

console.log(getAdults(users));
console.log(getAdultsFor(users));

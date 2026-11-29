// Сгруппировать студентов по group → Map<group, students[]>

const students = [
  { name: 'Alice', age: 20, group: 'A' },
  { name: 'Bob', age: 21, group: 'B' },
  { name: 'Charlie', age: 20, group: 'A' },
  { name: 'Dave', age: 22, group: 'B' },
  { name: 'Eve', age: 21, group: 'A' },
];

const groupFunc = (arr) => {
  const map = new Map();

  for (let i = 0; i < arr.length; i++) {
    if (map.has(arr[i].group)) {
      map.get(arr[i].group).push(arr[i])
    } else {
      map.set(arr[i].group, [arr[i]])
    }
  }

  return map
}

console.log(groupFunc(students));

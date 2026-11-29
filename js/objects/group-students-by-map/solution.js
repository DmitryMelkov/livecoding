// Сгруппировать студентов по group → Map<group, students[]>

const students = [
  { name: 'Alice', age: 20, group: 'A' },
  { name: 'Bob', age: 21, group: 'B' },
  { name: 'Charlie', age: 20, group: 'A' },
  { name: 'Dave', age: 22, group: 'B' },
  { name: 'Eve', age: 21, group: 'A' },
];

const groupedStudents = (arr) => {
  const map = new Map();
  for (let i = 0; i < arr.length; i++) {
    const group = arr[i].group;
    if (map.has(group)) {
      map.get(group).push(arr[i]);
    } else {
      map.set(group, [arr[i]]);
    }
  }
  return map;
};

console.log(groupedStudents(students));

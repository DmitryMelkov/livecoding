// Каррирование: sum(1)(2)(3) → 6

function sum(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  }
}

console.log(sum(1)(2)(3)); // 6
console.log(sum(5)(10)(-2)); // 13



async function fetchData(id) {
  console.log(`Fetch start ${id}`);
  await new Promise(resolve => setTimeout(resolve, 0));
  console.log(`Fetch end ${id}`);
  return `Data ${id}`;
}

async function init() {
  console.log('Init start');

  const p1 = fetchData(1);
  const p2 = fetchData(2);

  await Promise.all([p1, p2]);

  console.log('Init end');
}

console.log('Script start');

init();

Promise.resolve().then(() => console.log('Microtask 1'));

setTimeout(() => console.log('Macrotask 1'), 0);

console.log('Script end');

// Script start
// Init start
// Fetch start 1
// Fetch start 2
// Script end
// Microtask 1
// Fetch end 1
// Fetch end 2
// Init end
// Macrotask 1
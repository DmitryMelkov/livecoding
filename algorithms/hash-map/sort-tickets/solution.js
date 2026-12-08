// Восстановить маршрут: to предыдущего = from следующего. O(n) через Map.

const tickets = [
  { from: 'Калининград', to: 'Челябинск' },
  { from: 'Москва', to: 'Калининград' },
  { from: 'Пятигорск', to: 'Краснодар' },
  { from: 'Челябинск', to: 'Астана' },
  { from: 'Краснодар', to: 'Москва' },
];

const sortTickets = (tickets) => {
  const fromMap = new Map();
  const destinations = new Set();

  for (const ticket of tickets) {
    fromMap.set(ticket.from, ticket);
    destinations.add(ticket.to);
  }

  let start;
  for (const ticket of tickets) {
    if (!destinations.has(ticket.from)) {
      start = ticket.from;
      break;
    }
  }

  const result = [];
  let city = start;

  while (fromMap.has(city)) {
    const ticket = fromMap.get(city);
    result.push(ticket);
    city = ticket.to;
  }

  return result;
};

console.log(sortTickets(tickets));
// [
//   { from: 'Пятигорск', to: 'Краснодар' },
//   { from: 'Краснодар', to: 'Москва' },
//   { from: 'Москва', to: 'Калининград' },
//   { from: 'Калининград', to: 'Челябинск' },
//   { from: 'Челябинск', to: 'Астана' },
// ]

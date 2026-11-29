// delayedLog — вывести сообщение через delay
// countdown — числа от n до 0 каждую секунду

const delayedLog = (message, delay) => {
  setTimeout(() => console.log(message), delay);
};

const countdown = (num) => {
  for (let i = num; i >= 0; i--) {
    setTimeout(() => console.log(i), (num - i) * 1000);
  }
};

// delayedLog('Привет', 1000);
// countdown(5);

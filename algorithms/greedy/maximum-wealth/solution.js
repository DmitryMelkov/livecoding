// Богатство клиента = сумма строки. Вернуть максимум среди клиентов.

const maximumWealth = (accounts) => {
  let maxWealth = 0;
  for (let i = 0; i < accounts.length; i++) {
    let sum = 0;
    for (let j = 0; j < accounts[i].length; j++) {
      sum += accounts[i][j];
    }
    if (sum > maxWealth) maxWealth = sum;
  }
  return maxWealth;
};

console.log(maximumWealth([[1, 2, 3], [3, 2, 1], [4, 5, 6]])); // 15

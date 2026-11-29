// Одна покупка + одна продажа позже. Макс. прибыль (или 0).

const maxProfit = (prices) => {
  let minPrice = prices[0];
  let best = 0;
  for (let i = 1; i < prices.length; i++) {
    const profit = prices[i] - minPrice;
    if (profit > best) best = profit;
    if (prices[i] < minPrice) minPrice = prices[i];
  }
  return best;
};

console.log(maxProfit([7, 1, 5, 3, 6, 4])); // 5
console.log(maxProfit([7, 6, 4, 3, 1])); // 0

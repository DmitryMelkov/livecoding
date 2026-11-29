// wait(ms) → Promise, resolve через ms
// sequentialCount — 1, 2, 3 с паузой
// failAfter + safeCall с try/catch

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const sequentialCount = async () => {
  await wait(1000);
  console.log(1);
  await wait(1000);
  console.log(2);
  await wait(1000);
  console.log(3);
};

const failAfter = (ms) =>
  new Promise((_, reject) => setTimeout(() => reject('Failed'), ms));

const safeCall = async () => {
  try {
    await failAfter(3000);
    console.log('success');
  } catch (error) {
    console.log(error);
  }
};

// sequentialCount();
// safeCall();

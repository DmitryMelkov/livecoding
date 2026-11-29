// Перепиши then-цепочку на async/await

function getData() {
  return fetch('https://api.example.com/data')
    .then((response) => response.json())
    .then((data) => {
      console.log('Данные:', data);
      return data;
    })
    .catch((error) => {
      console.error('Ошибка:', error);
    });
}

async function getDataResult() {
  try {
    const response = await fetch('https://api.example.com/data');
    if (!response.ok) {
      throw new Error('http error');
    }
    const data = await response.json();
    console.log('Данные:', data);
    return data;
  } catch (error) {
    console.error('Ошибка:', error);
  } finally {
    console.log('запрос выполнился');
  }
}

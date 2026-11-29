// getUser(id) — fetch + json + обработка ошибок

const getUser = async (id) => {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    if (!response.ok) {
      throw new Error('HTTP error');
    }
    const user = await response.json();
    return user;
  } catch (error) {
    console.log(`Error: ${error}`);
    return null;
  } finally {
    console.log('Запрос юзеров произведен');
  }
};

// getUser(1).then((user) => {
//   if (user) console.log(user.name);
//   else console.log('Пользователь не найден');
// });

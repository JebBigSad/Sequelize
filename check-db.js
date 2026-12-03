const { sequelize } = require('./models');

async function checkConnection() {
  try {
    await sequelize.authenticate();
    console.log('Подключение к PostgreSQL успешно!');
  } catch (error) {
    console.error('Ошибка подключения:', error.message);
  } finally {
    await sequelize.close();
  }
}

checkConnection();
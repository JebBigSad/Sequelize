const { sequelize } = require('./models');

async function syncDatabase() {
  try {
    await sequelize.sync();

    console.log('Таблицы успешно созданы!');
  } catch (error) {
    console.error('Ошибка создания таблиц:', error);
  } finally {
    await sequelize.close();
  }
}

syncDatabase();
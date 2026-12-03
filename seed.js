const { sequelize, Category, Product } = require('./models');

async function seedDatabase() {
  try {
    await sequelize.authenticate();

    const categories = await Category.bulkCreate([
      { name: 'Спортивная обувь' },
      { name: 'Повседневная обувь' },
      { name: 'Зимняя обувь' },
    ]);

    await Product.bulkCreate([
      {
        name: 'AirRun StepPro',
        price: 5600,
        categoryId: categories[0].id,
      },
      {
        name: 'Urban Trail',
        price: 12800,
        categoryId: categories[0].id,
      },
      {
        name: 'Classic Derby',
        price: 7600,
        categoryId: categories[1].id,
      },
      {
        name: 'City Sneakers',
        price: 3500,
        categoryId: categories[1].id,
      },
      {
        name: 'Nordic Boot',
        price: 11200,
        categoryId: categories[2].id,
      },
    ]);

    console.log('Тестовые данные успешно добавлены!');
  } catch (error) {
    console.error('Ошибка заполнения базы:', error);
  } finally {
    await sequelize.close();
  }
}

seedDatabase();

const { sequelize, Category, Product } = require('./models');
const { Op } = require('sequelize');

async function runQueries() {
  try {
    await sequelize.authenticate();

    const products = await Product.findAll({
      include: {
        model: Category,
      },
    });

    console.log('\n1. Все товары с категориями:');
    console.log(JSON.stringify(products, null, 2));

    const expensiveProducts = await Product.findAll({
      where: {
        price: {
          [Op.gt]: 1000,
        },
      },
    });

    console.log('\n2. Товары дороже 1000:');
    console.log(JSON.stringify(expensiveProducts, null, 2));

    const categoryProducts = await Product.findAll({
      where: {
        categoryId: 1,
      },
      include: {
        model: Category,
      },
    });

    console.log('\n3. Товары спортивной категории:');
    console.log(JSON.stringify(categoryProducts, null, 2));

    const newProduct = await Product.create({
      name: 'Running Shoes Pro',
      price: 8900,
      categoryId: 1,
    });

    console.log('\n4. Создан новый товар:');
    console.log(JSON.stringify(newProduct, null, 2));

    const searchProducts = await Product.findAll({
      where: {
        name: {
          [Op.like]: '%AirRun%',
        },
      },
    });

    console.log('\n5. Поиск товаров по названию:');
    console.log(JSON.stringify(searchProducts, null, 2));

  } catch (error) {
    console.error('Ошибка выполнения запросов:', error);
  } finally {
    await sequelize.close();
  }
}

runQueries();

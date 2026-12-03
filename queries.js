const { sequelize, Category, Product } = require('./models');
const { Op } = require('sequelize');

async function runQueries() {
  try {
    await sequelize.authenticate();

    // 1. Все товары вместе с категориями
    const products = await Product.findAll({
      include: {
        model: Category,
      },
    });

    console.log('\n1. Все товары с категориями:');
    console.log(JSON.stringify(products, null, 2));


    // 2. Найти товар по ID
    const product = await Product.findByPk(1);

    console.log('\n2. Товар по ID:');
    console.log(JSON.stringify(product, null, 2));


    // 3. Найти товары дороже 5000
    const expensiveProducts = await Product.findAll({
      where: {
        price: {
          [Op.gt]: 5000,
        },
      },
    });

    console.log('\n3. Товары дороже 5000:');
    console.log(JSON.stringify(expensiveProducts, null, 2));


    // 4. Найти товары конкретной категории
    const categoryProducts = await Product.findAll({
      where: {
        categoryId: 1,
      },
      include: {
        model: Category,
      },
    });

    console.log('\n4. Товары спортивной категории:');
    console.log(JSON.stringify(categoryProducts, null, 2));


    // 5. Создать новый товар
    const newProduct = await Product.create({
      name: 'Running Shoes Pro',
      price: 8900,
      categoryId: 1,
    });

    console.log('\n5. Создан новый товар:');
    console.log(JSON.stringify(newProduct, null, 2));

  } catch (error) {
    console.error('Ошибка выполнения запросов:', error);
  } finally {
    await sequelize.close();
  }
}

runQueries();
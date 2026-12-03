const sequelize = require('./database');

const Category = require('./Category');
const Product = require('./Product');

Category.hasMany(Product, {
  foreignKey: 'categoryId',
});

Product.belongsTo(Category, {
  foreignKey: 'categoryId',
});

module.exports = {
  sequelize,
  Category,
  Product,
};
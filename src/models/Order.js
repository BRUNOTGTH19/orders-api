const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

/**
 * Tabela: Order
 * Mapeamento: numeroPedido -> orderId | valorTotal -> value | dataCriacao -> creationDate
 */
const Order = sequelize.define(
  'Order',
  {
    orderId: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    value: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    creationDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    tableName: 'Order',
    timestamps: false,
  }
);

/**
 * Tabela: Items
 * Mapeamento: idItem -> productId | quantidadeItem -> quantity | valorItem -> price
 */
const Item = sequelize.define(
  'Item',
  {
    orderId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    productId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
  },
  {
    tableName: 'Items',
    timestamps: false,
  }
);

// Relacionamento: um pedido tem muitos items
Order.hasMany(Item, { foreignKey: 'orderId', sourceKey: 'orderId', as: 'items' });
Item.belongsTo(Order, { foreignKey: 'orderId', targetKey: 'orderId' });

module.exports = { Order, Item };
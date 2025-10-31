const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const ItemCategory = sequelize.define(
    'ItemCategory',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      description: {
        type: DataTypes.TEXT,
      },
    },
    {
      tableName: 'item_categories',
      timestamps: true,
    }
  );

  return ItemCategory;
};
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Item = sequelize.define(
    'Item',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      item_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      category_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'item_categories', key: 'id' },
      },
      subcategory_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: { model: 'item_subcategories', key: 'id' },
      },
      dosage: {
        type: DataTypes.STRING,
      },
      description: {
        type: DataTypes.TEXT,
      },
      base_price: {
        type: DataTypes.DECIMAL(10, 2),
      },
      purchase_price: {
        type: DataTypes.DECIMAL(10, 2),
      },
      selling_price: {
        type: DataTypes.DECIMAL(10, 2),
      },
      mrp: {
        type: DataTypes.DECIMAL(10, 2),
      },
      wholesale_price: {
        type: DataTypes.DECIMAL(10, 2),
      },
      sgst: {
        type: DataTypes.DECIMAL(5, 2),
      },
      cgst: {
        type: DataTypes.DECIMAL(5, 2),
      },
      other_tax: {
        type: DataTypes.DECIMAL(5, 2),
      },
    },
    {
      tableName: 'items',
      timestamps: true,
    }
  );

  Item.associate = (models) => {
    Item.belongsTo(models.ItemCategory, { foreignKey: 'category_id', as: 'category' });
    Item.belongsTo(models.ItemSubCategory, { foreignKey: 'subcategory_id', as: 'subcategory' });
  };

  return Item;
};

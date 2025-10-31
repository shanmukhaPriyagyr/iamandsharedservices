const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const ItemSubCategory = sequelize.define(
    'ItemSubCategory',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      category_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'item_categories', key: 'id' },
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
      tableName: 'item_subcategories',
      timestamps: true,
    }
  );

  ItemSubCategory.associate = (models) => {
    ItemSubCategory.belongsTo(models.ItemCategory, { foreignKey: 'category_id', as: 'category' });
  };

  return ItemSubCategory;
};

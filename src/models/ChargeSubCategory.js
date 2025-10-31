const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const ChargeSubCategory = sequelize.define(
    'ChargeSubCategory',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      chargeCategory_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'charge_categories', key: 'id' },
      },
      ChargeSubcategory_name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
    },
    {
      tableName: 'charge_subcategories',
      timestamps: true,
    }
  );

  ChargeSubCategory.associate = (models) => {
    ChargeSubCategory.belongsTo(models.ChargeCategory, { foreignKey: 'chargeCategory_id', as: 'category' });
  };

  return ChargeSubCategory;
};




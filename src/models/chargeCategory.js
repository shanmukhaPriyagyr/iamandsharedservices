const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const ChargeCategory = sequelize.define(
    'ChargeCategory',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      chargeCategory_name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
    },
    {
      tableName: 'charge_categories',
      timestamps: true,
    }
  );

  return ChargeCategory;
};
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const StoreType = sequelize.define(
    'StoreType',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
      },
    },
    {
      tableName: 'store_types',
      timestamps: true,
    }
  );

  return StoreType;
};

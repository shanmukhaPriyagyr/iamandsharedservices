const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const TPAList = sequelize.define(
    'TPAList',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      tpa_name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
    },
    {
      tableName: 'tpa_list',
      timestamps: true,
    }
  );

  return TPAList;
};
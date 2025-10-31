const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const PackageInstallmentMaster = sequelize.define(
    'PackageInstallmentMaster',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      hospital_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      unit_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      no_of_installment: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      first_installment: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      second_installment: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      third_installment: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      fourth_installment: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      status: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      tableName: 'package_installment_master',
      timestamps: true,
    }
  );


  return PackageInstallmentMaster;
};





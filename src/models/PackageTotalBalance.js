const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Packages = sequelize.define(
    'Packages',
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
      department_name: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      package_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      total_price: {
        type: DataTypes.DECIMAL(14, 2),
        allowNull: true,
      },
      discount_percentage: {
        type: DataTypes.DECIMAL(14, 2),
        allowNull: true,
      },
      discount_price: {
        type: DataTypes.DECIMAL(14, 2),
        allowNull: true,
      },
      final_price: {
        type: DataTypes.DECIMAL(14, 2),
        allowNull: false,
      },
      start_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      end_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      no_of_installment: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      no_of_day: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      // installment_payment_date: {
      //   type: DataTypes.DATEONLY,
      //   allowNull: true,
      // },
      status: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      tableName: 'package_lists',
      timestamps: true,
    }
  );


  return Packages;
};



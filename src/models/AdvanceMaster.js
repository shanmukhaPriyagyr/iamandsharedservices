const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const AdvanceMaster = sequelize.define(
    'AdvanceMaster',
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
      advance_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    //   total_price: {
    //     type: DataTypes.STRING,
    //     allowNull: true,
    //   },
    //   discount_percentage: {
    //     type: DataTypes.STRING,
    //     allowNull: true,
    //   },
    //   discount_price: {
    //     type: DataTypes.STRING,
    //     allowNull: true,
    //   },
      advance_amt: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      status: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      tableName: 'advance_master',
      timestamps: true,
    }
  );


  return AdvanceMaster;
};




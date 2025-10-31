const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Taxes = sequelize.define('Taxes', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  tax_name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  tax_percentage: {
    type: DataTypes.STRING,
    allowNull: false
  },
//   tax_charges: {
//     type: DataTypes.STRING,
//     allowNull: true
//   },
}, {
  tableName: 'taxes',
  timestamps: false
});

module.exports = Taxes;






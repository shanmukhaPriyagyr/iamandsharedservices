const { DataTypes } = require('sequelize');
const bcrypt = require('bcrypt');

module.exports = (sequelize) => {
  const LeaveList = sequelize.define(
    'LeaveList',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      hospital_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'hospitals', // Referencing table name
          key: 'id',
        },
      },
      unit_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'hospital_locations', // Referencing the HospitalLocation table
          key: 'id',
        },
      },
      employee_id: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      employee_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      leave_type: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      leave_start_date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      leave_end_date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      apply_date: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      approval_status: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      approval_to: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      updatedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: 'leave_list',
      timestamps: true,
    }
  );
  LeaveList.associate = (models) => {
    LeaveList.belongsTo(models.Hospital, {
        foreignKey: 'hospital_id',
        as: 'hospital',
      });
      LeaveList.belongsTo(models.HospitalLocation, {
        foreignKey: 'unit_id',
        as: 'hospitalLocation',
      });
  };
  return LeaveList;
};














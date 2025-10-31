const { DataTypes } = require('sequelize');
const bcrypt = require('bcrypt');

module.exports = (sequelize) => {
  const ShiftMaster = sequelize.define(
    'ShiftMaster',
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
      role_id: { // Foreign key for Role
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'roles',
          key: 'id',
        },
      },
      designation_id: { // Foreign key for StaffDesignation
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'staff_designations',
          key: 'id',
        },
      },
      department_id: { // Foreign key for Department
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'departments',
          key: 'id',
        },
      },
      specialization_id: { // Foreign key for Department
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'specialization',
          key: 'id',
        },
      },
      from_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      to_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      shift: {
        type: DataTypes.JSON,
        allowNull: false,
      },
      start_time: {
        type: DataTypes.TIME,
        allowNull: false,
      },
      end_time: {
        type: DataTypes.TIME,
        allowNull: false,
      },
      eligible_for_overtime: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      max_shift_allowed: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      max_role_allowed: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      description: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      status: {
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
      tableName: 'shift_master',
      timestamps: true,
    }
  );
  ShiftMaster.associate = (models) => {
    ShiftMaster.belongsTo(models.Role, {
        foreignKey: 'role_id',
        as: 'role',
      });
      ShiftMaster.belongsTo(models.Specialization, {
        foreignKey: 'specialization_id',
        as: 'specialization',
      });
      ShiftMaster.belongsTo(models.StaffDesignation, {
        foreignKey: 'designation_id',
        as: 'staffdesignations',
      });
  
      ShiftMaster.belongsTo(models.Department, {
        foreignKey: 'department_id',
        as: 'department',
      });
      ShiftMaster.belongsTo(models.Hospital, {
        foreignKey: 'hospital_id',
        as: 'hospital',
      });
      ShiftMaster.belongsTo(models.HospitalLocation, {
        foreignKey: 'unit_id',
        as: 'hospitalLocation',
      });
  };
  return ShiftMaster;
};








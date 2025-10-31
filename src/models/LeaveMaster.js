const { DataTypes } = require('sequelize');
const bcrypt = require('bcrypt');

module.exports = (sequelize) => {
  const LeaveMaster = sequelize.define(
    'LeaveMaster',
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
      leave_type: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      from_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      to_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      no_of_days: {
        type: DataTypes.INTEGER,
        allowNull: false,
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
      tableName: 'leave_master',
      timestamps: true,
    }
  );
  LeaveMaster.associate = (models) => {
    LeaveMaster.belongsTo(models.Role, {
        foreignKey: 'role_id',
        as: 'role',
      });
      LeaveMaster.belongsTo(models.Specialization, {
        foreignKey: 'specialization_id',
        as: 'specialization',
      });
      LeaveMaster.belongsTo(models.StaffDesignation, {
        foreignKey: 'designation_id',
        as: 'staffdesignations',
      });
  
      LeaveMaster.belongsTo(models.Department, {
        foreignKey: 'department_id',
        as: 'department',
      });
      LeaveMaster.belongsTo(models.Hospital, {
        foreignKey: 'hospital_id',
        as: 'hospital',
      });
      LeaveMaster.belongsTo(models.HospitalLocation, {
        foreignKey: 'unit_id',
        as: 'hospitalLocation',
      });
  };
  return LeaveMaster;
};











const { DataTypes } = require('sequelize');
const bcrypt = require('bcrypt');

module.exports = (sequelize) => {
  const RosterList = sequelize.define(
    'RosterList',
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
      start_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      end_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      shift: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      multiple_shifts: {
        type: DataTypes.JSON, // Update to store an array of strings
        allowNull: true,
      },
      no_of_slots: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      doctor_estimated_time_for_slot: {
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
      tableName: 'roster_list',
      timestamps: true,
    }
  );
  RosterList.associate = (models) => {
    RosterList.belongsTo(models.Hospital, {
        foreignKey: 'hospital_id',
        as: 'hospital',
      });
      RosterList.belongsTo(models.HospitalLocation, {
        foreignKey: 'unit_id',
        as: 'hospitalLocation',
      });
      RosterList.belongsTo(models.Role, {
        foreignKey: 'role_id',
        as: 'role',
      });
  
      RosterList.belongsTo(models.StaffDesignation, {
        foreignKey: 'designation_id',
        as: 'staffdesignations',
      });
  
      RosterList.belongsTo(models.Department, {
        foreignKey: 'department_id',
        as: 'department',
      });
      RosterList.belongsTo(models.Specialization, {
        foreignKey: 'specialization_id',
        as: 'specialization',
      });
  };
  return RosterList;
};








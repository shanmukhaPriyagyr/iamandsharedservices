const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Role = sequelize.define(
    'Role',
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
      roleName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: { //
        type: DataTypes.STRING,
        allowNull: true,
      },
      is_doctor: { 
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      is_nurse: { 
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        // defaultValue: true,
        allowNull: false,
      },
    },
    {
      tableName: 'roles',
      timestamps: true,
    }
  );

  Role.associate = (models) => {
    Role.hasMany(models.RolePermission, {
      foreignKey: 'role_id',
      as: 'rolePermissions',
    });
    Role.hasMany(models.Staff, {
      foreignKey: 'role_id',
      as: 'staff',
    });
    Role.hasMany(models.LeaveMaster, {
      foreignKey: 'role_id',
      as: 'leavemaster',
    });
    Role.hasMany(models.RosterList, {
      foreignKey: 'role_id',
      as: 'rosterlist',
    });
    Role.hasMany(models.ShiftMaster, {
      foreignKey: 'role_id',
      as: 'shiftmaster',
    });
    Role.belongsTo(models.Hospital, {
      foreignKey: 'hospital_id',
      as: 'hospital',
    });
    Role.belongsTo(models.HospitalLocation, {
      foreignKey: 'unit_id',
      as: 'hospitalLocation',
    });
    Role.hasMany(models.DepartmentRole, {
      foreignKey: 'role_id',
      as: 'departmentrole',
    });
  };

  return Role;
};




const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const StaffDesignation = sequelize.define(
    'StaffDesignation',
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
      designation: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: { //
        type: DataTypes.STRING,
        allowNull: true,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        // defaultValue: true,
        allowNull: false,
      },
    },
    {
      tableName: 'staff_designations',
      timestamps: true,
    }
  );

  StaffDesignation.associate = (models) => {
    StaffDesignation.hasMany(models.Staff, {
      foreignKey: 'designation_id',
      as: 'staff',
    });
    StaffDesignation.hasMany(models.RosterList, {
      foreignKey: 'designation_id',
      as: 'rosterlist',
    });
    StaffDesignation.hasMany(models.LeaveMaster, {
      foreignKey: 'designation_id',
      as: 'leavemaster',
    });
    StaffDesignation.hasMany(models.ShiftMaster, {
      foreignKey: 'designation_id',
      as: 'shiftmaster',
    });
    StaffDesignation.belongsTo(models.Hospital, {
      foreignKey: 'hospital_id',
      as: 'hospital',
    });
    StaffDesignation.belongsTo(models.HospitalLocation, {
      foreignKey: 'unit_id',
      as: 'hospitalLocation',
    });
  };
  return StaffDesignation;
};




const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Department = sequelize.define(
    'Department',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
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
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      department_type: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      location: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      gst_no: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      start_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      description: {//
        type: DataTypes.STRING,
        allowNull: true,
      },
      head_of_department: {//
        type: DataTypes.STRING,
        allowNull: true,
      },
      contact_no: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      pincode: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      city: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      district: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      state: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      door_no: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      main_area: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      country: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      landmark: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      sequence: {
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
      tableName: 'departments',
      timestamps: true,
    }
  );

  // Department.associate = (models) => {
  //   Department.belongsTo(models.Hospital, {
  //     foreignKey: 'hospital_id',
  //     as: 'hospital',
  //   });
  // };
  Department.associate = (models) => {
    Department.belongsTo(models.Hospital, {
      foreignKey: 'hospital_id',
      as: 'hospital',
    });
    Department.belongsTo(models.HospitalLocation, {
      foreignKey: 'unit_id',
      as: 'hospitalLocation',
    });
    Department.hasMany(models.SubDepartment, {
      foreignKey: 'department_id',
      as: 'subdepartment',
    });
    Department.hasMany(models.Staff, {
      foreignKey: 'department_id',
      as: 'staff',
    });
    Department.hasMany(models.RosterList, {
      foreignKey: 'department_id',
      as: 'rosterlist',
    });
    Department.hasMany(models.LeaveMaster, {
      foreignKey: 'department_id',
      as: 'leavemaster',
    });
    Department.hasMany(models.ShiftMaster, {
      foreignKey: 'department_id',
      as: 'shiftmaster',
    });
    Department.hasMany(models.RadiologyServiceList, {
      foreignKey: 'department_id',
      as: 'radiologyservicelist',
    });
    Department.hasMany(models.Modality, {
      foreignKey: 'department_id',
      as: 'modality',
    });
    Department.hasMany(models.RadiologyServiceScheduling, {
      foreignKey: 'department_id',
      as: 'radiologyservicescheduling',
    });
    Department.hasMany(models.ModalityServiceScheduling, {
      foreignKey: 'department_id',
      as: 'modalityservicescheduling',
    });
    Department.hasMany(models.ModaServMapping, {
      foreignKey: 'department_id',
      as: 'modaservmapping',
    });
    Department.hasMany(models.LaboratoryInvestigationList, {
      foreignKey: 'department_id',
      as: 'laboratoryinvestigationlist',
    });
    Department.hasMany(models.LaboratoryTestList, {
      foreignKey: 'department_id',
      as: 'laboratorytestlist',
    });
    Department.hasMany(models.LaboratoryTestParametersList, {
      foreignKey: 'department_id',
      as: 'laboratorytestparameterslist',
    });
    Department.hasMany(models.RadiologyResultTemplate, {
      foreignKey: 'department_id',
      as: 'radiologyresulttemplate',
    });
    Department.hasMany(models.DepartmentRole, {
      foreignKey: 'department_id',
      as: 'departmentrole',
    });
  };
  return Department;
};







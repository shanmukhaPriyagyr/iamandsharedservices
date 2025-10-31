const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const HospitalLocation = sequelize.define(
    'HospitalLocation',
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
          model: 'hospitals', // Referencing table name for compatibility
          key: 'id',
        },
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      address: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      city: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      state: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      zip_code: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      country: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      longitude: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      latitude: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      phone_number: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      updated_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: 'hospital_locations',
      timestamps: false,
    }
  );

  HospitalLocation.associate = (models) => {
    HospitalLocation.belongsTo(models.Hospital, {
      foreignKey: 'hospital_id',
      as: 'hospital',
    });
    HospitalLocation.hasMany(models.Department, {
        foreignKey: 'unit_id',
        as: 'departments',
      });
      HospitalLocation.hasMany(models.Role, {
        foreignKey: 'unit_id',
        as: 'roles',
      });
      HospitalLocation.hasMany(models.Specialization, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'specialization',    // Alias for the related model
      });
      HospitalLocation.hasMany(models.StaffDesignation, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'staffdesignations',    // Alias for the related model
      });
      HospitalLocation.hasMany(models.Staff, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'staffs',    // Alias for the related model
      });
      HospitalLocation.hasMany(models.LeaveList, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'leavelist',    // Alias for the related model
      });
      HospitalLocation.hasMany(models.RosterList, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'rosterlist',    // Alias for the related model
      });
      HospitalLocation.hasMany(models.ShiftMaster, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'shiftmaster',    // Alias for the related model
      });
      HospitalLocation.hasMany(models.SubDepartment, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'subdepartment',    // Alias for the related model
      });
      HospitalLocation.hasMany(models.Modality, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'modality',    // Alias for the related model
      });
      HospitalLocation.hasMany(models.RadiologyServiceList, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'radiologyservicelist',    // Alias for the related model
      });
      HospitalLocation.hasMany(models.RadiologyServiceScheduling, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'radiologyservicescheduling',    // Alias for the related model
      });
      HospitalLocation.hasMany(models.ModalityServiceScheduling, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'modalityservicescheduling',    // Alias for the related model
      });
      HospitalLocation.hasMany(models.ModaServMapping, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'modaservmapping',    // Alias for the related model
      });
      HospitalLocation.hasMany(models.LaboratoryInvestigationList, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'laboratoryinvestigationlist',    // Alias for the related model
      });
      HospitalLocation.hasMany(models.LaboratoryTestList, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'laboratorytestlist',    // Alias for the related model
      });
      HospitalLocation.hasMany(models.LaboratoryTestParametersList, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'laboratorytestparameterslist',    // Alias for the related model
      });
      HospitalLocation.hasMany(models.RadiologyResultTemplate, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'radiologyresulttemplate',    // Alias for the related model
      });
      HospitalLocation.hasMany(models.TemplateList, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'templatelist',    // Alias for the related model
      });
      HospitalLocation.hasMany(models.TemplateListItems, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'templatelistitems',    // Alias for the related model
      });
      HospitalLocation.hasMany(models.PhysiotherapyServiceList, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'physiotherapyservicelist',    // Alias for the related model
      });
      HospitalLocation.hasMany(models.PhysiotherapyConditionList, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'physiotherapyconditionlist',    // Alias for the related model
      });
      HospitalLocation.hasMany(models.PhysiotherapyTreatmentList, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'physiotherapytreatmentlist',    // Alias for the related model
      });
      HospitalLocation.hasMany(models.PatientInfectionList, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'patientinfectionlist',    // Alias for the related model
      });
      HospitalLocation.hasMany(models.StaffInfectionList, {
        foreignKey: 'unit_id',  // This is the foreign key in HospitalLocation
        as: 'staffinfectionlist',    // Alias for the related model
      });
  };

  return HospitalLocation;
};

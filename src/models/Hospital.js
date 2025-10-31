const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Hospital = sequelize.define(
    'Hospital',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      group_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'groups', // Referencing table name for compatibility
          key: 'id',
        },
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      location: {
        type: DataTypes.TEXT,
      },
      contact_info: {
        type: DataTypes.JSON,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      tableName: 'hospitals',
      timestamps: true,
    }
  );

  Hospital.associate = (models) => {
    Hospital.belongsTo(models.Group, {
      foreignKey: 'group_id',
      as: 'group',
    });
    Hospital.hasMany(models.Department, {
      foreignKey: 'hospital_id',
      as: 'departments',
    });
    Hospital.hasMany(models.Role, {
      foreignKey: 'hospital_id',
      as: 'roles',
    });
    Hospital.hasMany(models.HospitalLocation, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'hospitalLocations',    // Alias for the related model
    });
    Hospital.hasMany(models.Specialization, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'specialization',    // Alias for the related model
    });
    Hospital.hasMany(models.StaffDesignation, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'staffdesignations',    // Alias for the related model
    });
    Hospital.hasMany(models.Staff, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'staffs',    // Alias for the related model
    });
    Hospital.hasMany(models.LeaveList, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'leavelist',    // Alias for the related model
    });
    Hospital.hasMany(models.RosterList, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'rosterlist',    // Alias for the related model
    });
    Hospital.hasMany(models.ShiftMaster, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'shiftmaster',    // Alias for the related model
    });
    Hospital.hasMany(models.SubDepartment, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'subdepartment',    // Alias for the related model
    });
    Hospital.hasMany(models.Modality, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'modality',    // Alias for the related model
    });
    Hospital.hasMany(models.RadiologyServiceList, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'radiologyservicelist',    // Alias for the related model
    });
    Hospital.hasMany(models.RadiologyServiceScheduling, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'radiologyservicescheduling',    // Alias for the related model
    });
    Hospital.hasMany(models.ModalityServiceScheduling, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'modalityservicescheduling',    // Alias for the related model
    });
    Hospital.hasMany(models.ModaServMapping, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'modaservmapping',    // Alias for the related model
    });
    Hospital.hasMany(models.LaboratoryInvestigationList, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'laboratoryinvestigationlist',    // Alias for the related model
    });
    Hospital.hasMany(models.LaboratoryTestList, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'laboratorytestlist',    // Alias for the related model
    });
    Hospital.hasMany(models.LaboratoryTestParametersList, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'laboratorytestparameterslist',    // Alias for the related model
    });
    Hospital.hasMany(models.RadiologyResultTemplate, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'radiologyresulttemplate',    // Alias for the related model
    });
    Hospital.hasMany(models.TemplateList, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'templatelist',    // Alias for the related model
    });
    Hospital.hasMany(models.TemplateListItems, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'templatelistitems',    // Alias for the related model
    });
    Hospital.hasMany(models.PhysiotherapyServiceList, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'physiotherapyservicelist',    // Alias for the related model
    });
    Hospital.hasMany(models.PhysiotherapyConditionList, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'physiotherapyconditionlist',    // Alias for the related model
    });
    Hospital.hasMany(models.PhysiotherapyTreatmentList, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'physiotherapytreatmentlist',    // Alias for the related model
    });
    Hospital.hasMany(models.PatientInfectionList, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'patientinfectionlist',    // Alias for the related model
    });
    Hospital.hasMany(models.StaffInfectionList, {
      foreignKey: 'hospital_id',  // This is the foreign key in HospitalLocation
      as: 'staffinfectionlist',    // Alias for the related model
    });
  };
  return Hospital;
};


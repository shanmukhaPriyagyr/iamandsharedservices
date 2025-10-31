const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const SubDepartment = sequelize.define(
    'SubDepartment',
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
      department_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'departments', // Referencing the HospitalLocation table
          key: 'id',
        },
      },
      sub_department_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: {//
        type: DataTypes.STRING,
        allowNull: true,
      },
      snomed_ct_code: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      snomed_ct_description: {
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
      tableName: 'sub_department',
      timestamps: true,
    }
  );

  // Department.associate = (models) => {
  //   Department.belongsTo(models.Hospital, {
  //     foreignKey: 'hospital_id',
  //     as: 'hospital',
  //   });
  // };
  SubDepartment.associate = (models) => {
    SubDepartment.belongsTo(models.Hospital, {
      foreignKey: 'hospital_id',
      as: 'hospital',
    });
    SubDepartment.belongsTo(models.HospitalLocation, {
      foreignKey: 'unit_id',
      as: 'hospitalLocation',
    });
    SubDepartment.belongsTo(models.Department, {
        foreignKey: 'department_id',
        as: 'departments',
      });
      SubDepartment.hasMany(models.Modality, {
        foreignKey: 'sub_department_id',
        as: 'modality',
      });
      SubDepartment.hasMany(models.RadiologyServiceList, {
        foreignKey: 'sub_department_id',
        as: 'radiologyservicelist',
      });
      SubDepartment.hasMany(models.RadiologyServiceScheduling, {
        foreignKey: 'sub_department_id',
        as: 'radiologyservicescheduling',
      });
      SubDepartment.hasMany(models.ModalityServiceScheduling, {
        foreignKey: 'sub_department_id',
        as: 'modalityservicescheduling',
      });
      SubDepartment.hasMany(models.ModaServMapping, {
        foreignKey: 'sub_department_id',
        as: 'modaservmapping',
      });
      SubDepartment.hasMany(models.LaboratoryInvestigationList, {
        foreignKey: 'sub_department_id',
        as: 'laboratoryinvestigationlist',
      });
      SubDepartment.hasMany(models.LaboratoryTestList, {
        foreignKey: 'sub_department_id',
        as: 'laboratorytestlist',
      });
      SubDepartment.hasMany(models.LaboratoryTestParametersList, {
        foreignKey: 'sub_department_id',
        as: 'laboratorytestparameterslist',
      });
      SubDepartment.hasMany(models.RadiologyResultTemplate, {
        foreignKey: 'sub_department_id',
        as: 'radiologyresulttemplate',
      });
  };
  return SubDepartment;
};












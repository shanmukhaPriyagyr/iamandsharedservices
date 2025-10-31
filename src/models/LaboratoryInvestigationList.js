const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const LaboratoryInvestigationList = sequelize.define(
    'LaboratoryInvestigationList',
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
          model: 'hospitals', 
          key: 'id',
        },
      },
      unit_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'hospital_locations', 
          key: 'id',
        },
      },
      department_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'departments', 
          key: 'id',
        },
      },
      department_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      sub_department_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'sub_department', 
          key: 'id',
        },
      },
      sub_department_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      investigation_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      investigation_type: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      applicable_for_gender: {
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
      scanned_ct_description: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      report_type: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      decimal_precision: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      precautions: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      turn_around_time: {
        type: DataTypes.TIME,
        allowNull: true,
      },
      doctor_required: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      outsourced: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      outsourced_vendor_name: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      sample_required: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      sample_collection_devise: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      no_of_units_required: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      blood_component: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      sample_collection_method: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      loinc_lcn: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      loinc_name: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      instructions: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      status: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        // defaultValue: true,
        allowNull: true,
      },
    },
    {
      tableName: 'laboratory_investigation_list',
      timestamps: true,
    }
  );



  LaboratoryInvestigationList.associate = (models) => {
    LaboratoryInvestigationList.belongsTo(models.Hospital, {
      foreignKey: 'hospital_id',
      as: 'hospital',
    });
    LaboratoryInvestigationList.belongsTo(models.HospitalLocation, {
      foreignKey: 'unit_id',
      as: 'hospitalLocation',
    });
    LaboratoryInvestigationList.belongsTo(models.Department, {
        foreignKey: 'department_id',
        as: 'departments',
      });
      LaboratoryInvestigationList.belongsTo(models.SubDepartment, {
        foreignKey: 'sub_department_id',
        as: 'subdepartment',
      });
  };
  return LaboratoryInvestigationList;
};


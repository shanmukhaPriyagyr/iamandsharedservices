const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const RadiologyServiceList = sequelize.define(
    'RadiologyServiceList',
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
      department_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      sub_department_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'sub_department', // Referencing the HospitalLocation table
          key: 'id',
        },
      },
      sub_department_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      service_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      applicable_for_gender: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      report_type: {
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
      unit_cost: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      doctor_required: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      consultation_charges: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      sac_code: {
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
      related_to_surgery: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      surgery_name: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      //   igst: {
      //     type: DataTypes.STRING,
      //     allowNull: true,
      //   },
      //   cgst: {
      //     type: DataTypes.STRING,
      //     allowNull: true,
      //   },
      //   sgst: {
      //     type: DataTypes.STRING,
      //     allowNull: true,
      //   },
      procedure_code: {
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
      tableName: 'radiology_service_list',
      timestamps: true,
    }
  );

  // Department.associate = (models) => {
  //   Department.belongsTo(models.Hospital, {
  //     foreignKey: 'hospital_id',
  //     as: 'hospital',
  //   });
  // };
  RadiologyServiceList.associate = (models) => {
    RadiologyServiceList.belongsTo(models.Hospital, {
      foreignKey: 'hospital_id',
      as: 'hospital',
    });
    RadiologyServiceList.belongsTo(models.HospitalLocation, {
      foreignKey: 'unit_id',
      as: 'hospitalLocation',
    });
    RadiologyServiceList.belongsTo(models.Department, {
      foreignKey: 'department_id',
      as: 'departments',
    });
    RadiologyServiceList.belongsTo(models.SubDepartment, {
      foreignKey: 'sub_department_id',
      as: 'subdepartment',
    });
    RadiologyServiceList.hasMany(models.RadiologyServiceScheduling, {
      foreignKey: 'service_id',
      as: 'radiologyservicescheduling',
    });
    RadiologyServiceList.hasMany(models.ModaServMapping, {
      foreignKey: 'service_id',
      as: 'modaservmapping',
    });
    RadiologyServiceList.hasMany(models.RadiologyResultTemplate, {
      foreignKey: 'service_id',
      as: 'radiologyresulttemplate',
    });
  };
  return RadiologyServiceList;
};





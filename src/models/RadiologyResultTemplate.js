const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const RadiologyResultTemplate = sequelize.define(
    'RadiologyResultTemplate',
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
      service_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'radiology_service_list',
          key: 'id',
        },
      },
      service_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      service_type: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      existing_format: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      format: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      gender: {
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
      tableName: 'radiology_result_template',
      timestamps: true,
    }
  );

  // Department.associate = (models) => {
  //   Department.belongsTo(models.Hospital, {
  //     foreignKey: 'hospital_id',
  //     as: 'hospital',
  //   });
  // };
  RadiologyResultTemplate.associate = (models) => {
    RadiologyResultTemplate.belongsTo(models.Hospital, {
      foreignKey: 'hospital_id',
      as: 'hospital',
    });
    RadiologyResultTemplate.belongsTo(models.HospitalLocation, {
      foreignKey: 'unit_id',
      as: 'hospitalLocation',
    });
    RadiologyResultTemplate.belongsTo(models.Department, {
        foreignKey: 'department_id',
        as: 'departments',
      });
      RadiologyResultTemplate.belongsTo(models.SubDepartment, {
        foreignKey: 'sub_department_id',
        as: 'subdepartment',
      });
      RadiologyResultTemplate.belongsTo(models.RadiologyServiceList, {
        foreignKey: 'service_id',
        as: 'radiologyservicelist',
      });
  };
  return RadiologyResultTemplate;
};








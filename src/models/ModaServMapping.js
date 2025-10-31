const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const ModaServMapping = sequelize.define(
    'ModaServMapping',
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
      modality_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'modalities',
          key: 'id',
        },
      },
      modality_name: {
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
      tableName: 'modality_service_mapping',
      timestamps: true,
    }
  );

  ModaServMapping.associate = (models) => {
    ModaServMapping.belongsTo(models.Hospital, {
      foreignKey: 'hospital_id',
      as: 'hospital',
    });
    ModaServMapping.belongsTo(models.HospitalLocation, {
      foreignKey: 'unit_id',
      as: 'hospitalLocation',
    });
    ModaServMapping.belongsTo(models.Department, {
        foreignKey: 'department_id',
        as: 'departments',
      });
      ModaServMapping.belongsTo(models.SubDepartment, {
        foreignKey: 'sub_department_id',
        as: 'subdepartment',
      });
      ModaServMapping.belongsTo(models.Modality, {
        foreignKey: 'modality_id',
        as: 'modality',
      });
      ModaServMapping.belongsTo(models.RadiologyServiceList, {
        foreignKey: 'service_id',
        as: 'radiologyservicelist',
      });
  };
  return ModaServMapping;
};














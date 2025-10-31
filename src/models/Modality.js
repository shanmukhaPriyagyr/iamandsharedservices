const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Modality = sequelize.define(
    'Modality',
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
      modality_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: {//
        type: DataTypes.STRING,
        allowNull: true,
      },
      last_service_date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      next_service_date: {
        type: DataTypes.DATE,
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
      tableName: 'modalities',
      timestamps: true,
    }
  );

  // Department.associate = (models) => {
  //   Department.belongsTo(models.Hospital, {
  //     foreignKey: 'hospital_id',
  //     as: 'hospital',
  //   });
  // };
  Modality.associate = (models) => {
    Modality.belongsTo(models.Hospital, {
      foreignKey: 'hospital_id',
      as: 'hospital',
    });
    Modality.belongsTo(models.HospitalLocation, {
      foreignKey: 'unit_id',
      as: 'hospitalLocation',
    });
    Modality.belongsTo(models.Department, {
        foreignKey: 'department_id',
        as: 'departments',
      });
      Modality.belongsTo(models.SubDepartment, {
        foreignKey: 'sub_department_id',
        as: 'subdepartment',
      });
      Modality.hasMany(models.ModalityServiceScheduling, {
        foreignKey: 'modality_id',
        as: 'modalityservicescheduling',
      });
      Modality.hasMany(models.ModaServMapping, {
        foreignKey: 'modality_id',
        as: 'modaservmapping',
      });
  };
  return Modality;
};

const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const ModalityServiceScheduling = sequelize.define(
    'ModalityServiceScheduling',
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
      modality_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'modalities', // Referencing the HospitalLocation table
          key: 'id',
        },
      },
      modality_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      from_time: {
        type: DataTypes.TIME,
        allowNull: false,
      },
      to_time: {
        type: DataTypes.TIME,
        allowNull: false,
      },
    //   slots: {
    //     type: DataTypes.TIME,
    //     allowNull: false,
    //   },
      week_day: {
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
      tableName: 'modality_service_scheduling',
      timestamps: true,
    }
  );

  // Department.associate = (models) => {
  //   Department.belongsTo(models.Hospital, {
  //     foreignKey: 'hospital_id',
  //     as: 'hospital',
  //   });
  // };
  ModalityServiceScheduling.associate = (models) => {
    ModalityServiceScheduling.belongsTo(models.Hospital, {
      foreignKey: 'hospital_id',
      as: 'hospital',
    });
    ModalityServiceScheduling.belongsTo(models.HospitalLocation, {
      foreignKey: 'unit_id',
      as: 'hospitalLocation',
    });
    ModalityServiceScheduling.belongsTo(models.Department, {
        foreignKey: 'department_id',
        as: 'departments',
      });
      ModalityServiceScheduling.belongsTo(models.SubDepartment, {
        foreignKey: 'sub_department_id',
        as: 'subdepartment',
      });
      ModalityServiceScheduling.belongsTo(models.Modality, {
        foreignKey: 'modality_id',
        as: 'modality',
      });
  };
  return ModalityServiceScheduling;
};








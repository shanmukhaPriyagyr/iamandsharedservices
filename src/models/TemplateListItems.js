const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const TemplateListItems = sequelize.define(
    'TemplateListItems',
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
      department_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      doctor_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      doctor_name: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      template_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      module_name: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      item_id: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      item_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      uom: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      dosage: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      dosage_unit: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      duration: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      duration_unit: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      total_quantity: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      route: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      sequence: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      food_relation: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      dep_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      dep_name: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      sub_department_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      sub_department_name: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      investigation_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      investigation_name: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      status: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      tableName: 'template_list_items',
      timestamps: true,
    }
  );




  TemplateListItems.associate = (models) => {
    TemplateListItems.belongsTo(models.Hospital, {
      foreignKey: 'hospital_id',
      as: 'hospital',
    });
    TemplateListItems.belongsTo(models.HospitalLocation, {
      foreignKey: 'unit_id',
      as: 'hospitalLocation',
    });
    // TemplateListItems.belongsTo(models.TemplateList, {
    //     foreignKey: 'templatemaster_id',
    //     as: 'templatelist',
    //   });
  };
  return TemplateListItems;
};



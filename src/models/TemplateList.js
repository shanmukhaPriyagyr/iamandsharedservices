const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const TemplateList = sequelize.define(
    'TemplateList',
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
      tableName: 'template_lists',
      timestamps: true,
    }
  );



  TemplateList.associate = (models) => {
    TemplateList.belongsTo(models.Hospital, {
      foreignKey: 'hospital_id',
      as: 'hospital',
    });
    TemplateList.belongsTo(models.HospitalLocation, {
      foreignKey: 'unit_id',
      as: 'hospitalLocation',
    });
    // TemplateList.hasMany(models.TemplateListItems, {
    //     foreignKey: 'templatemaster_id',
    //     as: 'templatelistitems',
    //   });
  };



  return TemplateList;
};


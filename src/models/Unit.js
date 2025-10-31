const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Unit = sequelize.define(
    'Unit',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      hospital_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'hospitals', key: 'id' },
      },
      department_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'departments', key: 'id' },
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
      },
      unit_head: {
        type: DataTypes.INTEGER,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      tableName: 'units',
      timestamps: true,
    }
  );

  Unit.associate = (models) => {
    Unit.belongsTo(models.Hospital, { foreignKey: 'hospital_id', as: 'hospital' });
    Unit.belongsTo(models.Department, { foreignKey: 'department_id', as: 'department' });
  };

  return Unit;
};

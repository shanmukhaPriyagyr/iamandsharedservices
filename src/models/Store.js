const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Store = sequelize.define(
    'Store',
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
      store_type_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'store_types', key: 'id' },
      },
      store_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      store_number: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      location: {
        type: DataTypes.STRING,
      },
      contact_info: {
        type: DataTypes.JSON,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      is_main: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      tableName: 'stores',
      timestamps: true,
    }
  );

  Store.associate = (models) => {
    Store.belongsTo(models.Hospital, { foreignKey: 'hospital_id', as: 'hospital' });
    Store.belongsTo(models.Department, { foreignKey: 'department_id', as: 'department' });
    Store.belongsTo(models.StoreType, { foreignKey: 'store_type_id', as: 'storeType' });
  };

  return Store;
};

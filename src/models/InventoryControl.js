const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const InventoryControl = sequelize.define(
    'InventoryControl',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      item_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'items', key: 'id' },
      },
      store_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'stores', key: 'id' },
      },
      quantity: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      min_qty: {
        type: DataTypes.INTEGER,
        defaultValue: 10,
      },
      max_qty: {
        type: DataTypes.INTEGER,
        defaultValue: 100,
      },
      reorder_level: {
        type: DataTypes.INTEGER,
        defaultValue: 15,
      },
    },
    {
      tableName: 'inventory_controls',
      timestamps: true,
    }
  );

  InventoryControl.associate = (models) => {
    InventoryControl.belongsTo(models.Item, { foreignKey: 'item_id', as: 'item' });
    InventoryControl.belongsTo(models.Store, { foreignKey: 'store_id', as: 'store' });
  };

  return InventoryControl;
};

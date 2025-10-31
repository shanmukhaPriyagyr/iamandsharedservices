const db = require('../models'); 
const InventoryControl = db.InventoryControl;
const Item = db.Item;
const Store = db.Store;

const createInventoryControl = async (data) => {
  return await InventoryControl.create(data);
};

const getInventoryControls = async () => {
  return await InventoryControl.findAll({
    include: [
      { model: Item, as: 'item' },
      { model: Store, as: 'store' }
    ]
  });
};

const getInventoryControlById = async (id) => {
  return await InventoryControl.findByPk(id, {
    include: [
      { model: Item, as: 'item' },
      { model: Store, as: 'store' }
    ]
  });
};

const updateInventoryControl = async (id, data) => {
  const inventoryControl = await InventoryControl.findByPk(id);
  if (!inventoryControl) throw new Error('InventoryControl not found');
  return await inventoryControl.update(data);
};

const deleteInventoryControl = async (id) => {
  const inventoryControl = await InventoryControl.findByPk(id);
  if (!inventoryControl) throw new Error('InventoryControl not found');
  return await inventoryControl.destroy();
};

module.exports = { createInventoryControl, getInventoryControls, getInventoryControlById, updateInventoryControl, deleteInventoryControl };

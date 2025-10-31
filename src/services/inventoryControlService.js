const inventoryControlRepository = require('../repositories/inventoryControlRepository');

const createInventoryControl = async (data) => {
  return await inventoryControlRepository.createInventoryControl(data);
};

const getInventoryControls = async () => {
  return await inventoryControlRepository.getInventoryControls();
};

const getInventoryControlById = async (id) => {
  return await inventoryControlRepository.getInventoryControlById(id);
};

const updateInventoryControl = async (id, data) => {
  return await inventoryControlRepository.updateInventoryControl(id, data);
};

const deleteInventoryControl = async (id) => {
  return await inventoryControlRepository.deleteInventoryControl(id);
};

module.exports = { createInventoryControl, getInventoryControls, getInventoryControlById, updateInventoryControl, deleteInventoryControl };

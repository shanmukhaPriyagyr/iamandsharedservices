const db = require('../models'); 
const StoreType = db.StoreType;

const createStoreType = async (data) => {
  return await StoreType.create(data);
};

const getStoreTypes = async () => {
  return await StoreType.findAll();
};

const getStoreTypeById = async (id) => {
  return await StoreType.findByPk(id);
};

const updateStoreType = async (id, data) => {
  const storeType = await StoreType.findByPk(id);
  if (!storeType) throw new Error('StoreType not found');
  return await storeType.update(data);
};

const deleteStoreType = async (id) => {
  const storeType = await StoreType.findByPk(id);
  if (!storeType) throw new Error('StoreType not found');
  return await storeType.destroy();
};

module.exports = { createStoreType, getStoreTypes, getStoreTypeById, updateStoreType, deleteStoreType };

const storeTypeRepository = require('../repositories/storeTypeRepository');

const createStoreType = async (data) => {
  return await storeTypeRepository.createStoreType(data);
};

const getStoreTypes = async () => {
  return await storeTypeRepository.getStoreTypes();
};

const getStoreTypeById = async (id) => {
  return await storeTypeRepository.getStoreTypeById(id);
};

const updateStoreType = async (id, data) => {
  return await storeTypeRepository.updateStoreType(id, data);
};

const deleteStoreType = async (id) => {
  return await storeTypeRepository.deleteStoreType(id);
};

module.exports = { createStoreType, getStoreTypes, getStoreTypeById, updateStoreType, deleteStoreType };

const storeRepository = require('../repositories/storeRepository');

const createStore = async (data) => {
  return await storeRepository.createStore(data);
};

const getStores = async () => {
  return await storeRepository.getStores();
};

const getStoreById = async (id) => {
  return await storeRepository.getStoreById(id);
};

const updateStore = async (id, data) => {
  return await storeRepository.updateStore(id, data);
};

const deleteStore = async (id) => {
  return await storeRepository.deleteStore(id);
};

module.exports = { createStore, getStores, getStoreById, updateStore, deleteStore };

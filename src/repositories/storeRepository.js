const db = require('../models'); 
const Store = db.Store;
const Hospital = db.Hospital;
const Department = db.Department;
const StoreType = db.StoreType;

const createStore = async (data) => {
  return await Store.create(data);
};

const getStores = async () => {
  return await Store.findAll({
    include: [
      { model: Hospital, as: 'hospital' },
      { model: Department, as: 'department' },
      { model: StoreType, as: 'storeType' }
    ]
  });
};

const getStoreById = async (id) => {
  return await Store.findByPk(id, {
    include: [
      { model: Hospital, as: 'hospital' },
      { model: Department, as: 'department' },
      { model: StoreType, as: 'storeType' }
    ]
  });
};

const updateStore = async (id, data) => {
  const store = await Store.findByPk(id);
  if (!store) throw new Error('Store not found');
  return await store.update(data);
};

const deleteStore = async (id) => {
  const store = await Store.findByPk(id);
  if (!store) throw new Error('Store not found');
  return await store.destroy();
};

module.exports = { createStore, getStores, getStoreById, updateStore, deleteStore };

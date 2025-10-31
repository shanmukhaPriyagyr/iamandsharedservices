const storeService = require('../services/storeService');

const createStore = async (req, res, next) => {
  try {
    const store = await storeService.createStore(req.body);
    res.status(201).json(store);
  } catch (error) {
    next(error);
  }
};

const getStores = async (req, res, next) => {
  try {
    const stores = await storeService.getStores();
    res.json(stores);
  } catch (error) {
    next(error);
  }
};

const getStoreById = async (req, res, next) => {
  try {
    const store = await storeService.getStoreById(req.params.id);
    if (!store) return res.status(404).json({ message: 'Store not found' });
    res.json(store);
  } catch (error) {
    next(error);
  }
};

const updateStore = async (req, res, next) => {
  try {
    const store = await storeService.updateStore(req.params.id, req.body);
    res.json(store);
  } catch (error) {
    next(error);
  }
};

const deleteStore = async (req, res, next) => {
  try {
    await storeService.deleteStore(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

module.exports = { createStore, getStores, getStoreById, updateStore, deleteStore };

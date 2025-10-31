const storeTypeService = require('../services/storeTypeService');

const createStoreType = async (req, res, next) => {
  try {
    const storeType = await storeTypeService.createStoreType(req.body);
    res.status(201).json(storeType);
  } catch (error) {
    next(error);
  }
};

const getStoreTypes = async (req, res, next) => {
  try {
    const storeTypes = await storeTypeService.getStoreTypes();
    res.json(storeTypes);
  } catch (error) {
    next(error);
  }
};

const getStoreTypeById = async (req, res, next) => {
  try {
    const storeType = await storeTypeService.getStoreTypeById(req.params.id);
    if (!storeType) return res.status(404).json({ message: 'StoreType not found' });
    res.json(storeType);
  } catch (error) {
    next(error);
  }
};

const updateStoreType = async (req, res, next) => {
  try {
    const storeType = await storeTypeService.updateStoreType(req.params.id, req.body);
    res.json(storeType);
  } catch (error) {
    next(error);
  }
};

const deleteStoreType = async (req, res, next) => {
  try {
    await storeTypeService.deleteStoreType(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

module.exports = { createStoreType, getStoreTypes, getStoreTypeById, updateStoreType, deleteStoreType };

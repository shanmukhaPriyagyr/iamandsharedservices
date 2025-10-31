const inventoryControlService = require('../services/inventoryControlService');

const createInventoryControl = async (req, res, next) => {
  try {
    const inventoryControl = await inventoryControlService.createInventoryControl(req.body);
    res.status(201).json(inventoryControl);
  } catch (error) {
    next(error);
  }
};

const getInventoryControls = async (req, res, next) => {
  try {
    const inventoryControls = await inventoryControlService.getInventoryControls();
    res.json(inventoryControls);
  } catch (error) {
    next(error);
  }
};

const getInventoryControlById = async (req, res, next) => {
  try {
    const inventoryControl = await inventoryControlService.getInventoryControlById(req.params.id);
    if (!inventoryControl) return res.status(404).json({ message: 'InventoryControl not found' });
    res.json(inventoryControl);
  } catch (error) {
    next(error);
  }
};

const updateInventoryControl = async (req, res, next) => {
  try {
    const inventoryControl = await inventoryControlService.updateInventoryControl(req.params.id, req.body);
    res.json(inventoryControl);
  } catch (error) {
    next(error);
  }
};

const deleteInventoryControl = async (req, res, next) => {
  try {
    await inventoryControlService.deleteInventoryControl(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

module.exports = { createInventoryControl, getInventoryControls, getInventoryControlById, updateInventoryControl, deleteInventoryControl };

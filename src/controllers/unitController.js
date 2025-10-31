const unitService = require('../services/unitService');

const createUnit = async (req, res, next) => {
  try {
    const unit = await unitService.createUnit(req.body);
    res.status(201).json(unit);
  } catch (error) {
    next(error);
  }
};

const getUnits = async (req, res, next) => {
  try {
    const units = await unitService.getUnits();
    res.json(units);
  } catch (error) {
    next(error);
  }
};

const updateUnit = async (req, res, next) => {
  try {
    const unit = await unitService.updateUnit(req.params.id, req.body);
    res.json(unit);
  } catch (error) {
    next(error);
  }
};

const deleteUnit = async (req, res, next) => {
  try {
    await unitService.deleteUnit(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

const getUnitById = async (req, res, next) => {
    try {
      const unit = await unitService.getUnitById(req.params.id);
      if (!unit) {
        return res.status(404).json({ message: 'Unit not found' });
      }
      res.status(200).json(unit);
    } catch (error) {
      next(error);
    }
};

module.exports = { createUnit, getUnits, updateUnit, deleteUnit, getUnitById };

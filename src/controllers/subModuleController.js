const subModuleService = require('../services/subModuleService');

const createSubModule = async (req, res, next) => {
  try {
    const subModule = await subModuleService.createSubModule(req.body);
    res.status(201).json(subModule);
  } catch (error) {
    next(error);
  }
};

const getSubModules = async (req, res, next) => {
  try {
    const subModules = await subModuleService.getSubModules();
    res.json(subModules);
  } catch (error) {
    next(error);
  }
};

const updateSubModule = async (req, res, next) => {
  try {
    const subModule = await subModuleService.updateSubModule(req.params.id, req.body);
    res.json(subModule);
  } catch (error) {
    next(error);
  }
};

const deleteSubModule = async (req, res, next) => {
  try {
    await subModuleService.deleteSubModule(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

const getSubModuleById = async (req, res, next) => {
  try {
    const subModule = await subModuleService.getSubModuleById(req.params.id);
    if (!subModule) {
      return res.status(404).json({ message: 'SubModule not found' });
    }
    res.json(subModule);
  } catch (error) {
    next(error);
  }
};

module.exports = { createSubModule, getSubModules, updateSubModule, deleteSubModule, getSubModuleById };

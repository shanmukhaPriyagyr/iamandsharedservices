const moduleService = require('../services/moduleService');

const createModule = async (req, res, next) => {
  try {
    const module = await moduleService.createModule(req.body);
    res.status(201).json(module);
  } catch (error) {
    next(error);
  }
};

const getModules = async (req, res, next) => {
  try {
    const modules = await moduleService.getModules();
    res.json(modules);
  } catch (error) {
    next(error);
  }
};

const getEntireMenus = async (req, res, next) => {
  try {
    const modules = await moduleService.getEntireMenus();
    res.json(modules);
  } catch (error) {
    next(error);
  }
};

const updateModule = async (req, res, next) => {
  try {
    const module = await moduleService.updateModule(req.params.id, req.body);
    res.json(module);
  } catch (error) {
    next(error);
  }
};

const deleteModule = async (req, res, next) => {
  try {
    await moduleService.deleteModule(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

const getModuleById = async (req, res, next) => {
  try {
    const module = await moduleService.getModuleById(req.params.id);
    if (!module) {
      return res.status(404).json({ message: 'Module not found' });
    }
    res.json(module);
  } catch (error) {
    next(error);
  }
};

module.exports = { createModule, getModules, updateModule, deleteModule, getModuleById, getEntireMenus };

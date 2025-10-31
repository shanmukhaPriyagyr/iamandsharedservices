const moduleRepository = require('../repositories/moduleRepository');

const createModule = async (data) => {
  return await moduleRepository.createModule(data);
};

const getModules = async () => {
  return await moduleRepository.getModules();
};

const getEntireMenus = async () => {
  return await moduleRepository.getEntireMenus();
};

const updateModule = async (id, data) => {
  return await moduleRepository.updateModule(id, data);
};

const deleteModule = async (id) => {
  return await moduleRepository.deleteModule(id);
};

const getModuleById = async (id) => {
  return await moduleRepository.findById(id);
};

module.exports = { createModule, getModules, updateModule, deleteModule, getModuleById, getEntireMenus };

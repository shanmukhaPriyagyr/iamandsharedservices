const subModuleRepository = require('../repositories/subModuleRepository');

const createSubModule = async (data) => {
  return await subModuleRepository.createSubModule(data);
};

const getSubModules = async () => {
  return await subModuleRepository.getSubModules();
};

const updateSubModule = async (id, data) => {
  return await subModuleRepository.updateSubModule(id, data);
};

const deleteSubModule = async (id) => {
  return await subModuleRepository.deleteSubModule(id);
};

const getSubModuleById = async (id) => {
  return await subModuleRepository.findById(id);
};

module.exports = { createSubModule, getSubModules, updateSubModule, deleteSubModule, getSubModuleById };

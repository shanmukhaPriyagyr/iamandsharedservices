const unitRepository = require('../repositories/unitRepository');

const createUnit = async (data) => {
  return await unitRepository.createUnit(data);
};

const getUnits = async () => {
  return await unitRepository.getUnits();
};

const updateUnit = async (id, data) => {
  return await unitRepository.updateUnit(id, data);
};

const deleteUnit = async (id) => {
  return await unitRepository.deleteUnit(id);
};

const getUnitById = async (id) => {
    return await unitRepository.findById(id);
};

module.exports = { createUnit, getUnits, updateUnit, deleteUnit, getUnitById };

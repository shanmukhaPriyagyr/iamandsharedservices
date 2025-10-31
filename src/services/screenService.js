const screenRepository = require('../repositories/screenRepository');

const createScreen = async (data) => {
  return await screenRepository.createScreen(data);
};

const getScreens = async () => {
  return await screenRepository.getScreens();
};

const updateScreen = async (id, data) => {
  return await screenRepository.updateScreen(id, data);
};

const deleteScreen = async (id) => {
  return await screenRepository.deleteScreen(id);
};

const getScreenById = async (id) => {
  return await screenRepository.findById(id);
};

module.exports = { createScreen, getScreens, updateScreen, deleteScreen, getScreenById };

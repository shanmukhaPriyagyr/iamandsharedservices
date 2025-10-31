const menuRepository = require('../repositories/menuRepository');

const createMenu = async (data) => {
  return await menuRepository.createMenu(data);
};

const getMenus = async () => {
  return await menuRepository.getMenus();
};

const updateMenu = async (id, data) => {
  return await menuRepository.updateMenu(id, data);
};

const deleteMenu = async (id) => {
  return await menuRepository.deleteMenu(id);
};

const getMenuById = async (id) => {
  return await menuRepository.findById(id);
};

module.exports = { createMenu, getMenus, updateMenu, deleteMenu, getMenuById };

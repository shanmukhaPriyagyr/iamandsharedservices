const subMenuRepository = require('../repositories/subMenuRepository');

const createSubMenu = async (data) => {
  return await subMenuRepository.createSubMenu(data);
};

const getSubMenus = async () => {
  return await subMenuRepository.getSubMenus();
};

const updateSubMenu = async (id, data) => {
  return await subMenuRepository.updateSubMenu(id, data);
};

const deleteSubMenu = async (id) => {
  return await subMenuRepository.deleteSubMenu(id);
};

const getSubMenuById = async (id) => {
  return await subMenuRepository.findById(id);
};

module.exports = { createSubMenu, getSubMenus, updateSubMenu, deleteSubMenu, getSubMenuById };

const itemCategoryRepository = require('../repositories/itemCategoryRepository');

const createItemCategory = async (data) => {
  return await itemCategoryRepository.createItemCategory(data);
};

const getItemCategories = async () => {
  return await itemCategoryRepository.getItemCategories();
};

const getItemCategoryById = async (id) => {
  return await itemCategoryRepository.getItemCategoryById(id);
};

const updateItemCategory = async (id, data) => {
  return await itemCategoryRepository.updateItemCategory(id, data);
};

const deleteItemCategory = async (id) => {
  return await itemCategoryRepository.deleteItemCategory(id);
};

module.exports = { createItemCategory, getItemCategories, getItemCategoryById, updateItemCategory, deleteItemCategory };

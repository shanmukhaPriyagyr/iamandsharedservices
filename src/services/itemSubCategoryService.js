const itemSubCategoryRepository = require('../repositories/itemSubCategoryRepository');

const createItemSubCategory = async (data) => {
  return await itemSubCategoryRepository.createItemSubCategory(data);
};

const getItemSubCategories = async () => {
  return await itemSubCategoryRepository.getItemSubCategories();
};

const getItemSubCategoryById = async (id) => {
  return await itemSubCategoryRepository.getItemSubCategoryById(id);
};

const updateItemSubCategory = async (id, data) => {
  return await itemSubCategoryRepository.updateItemSubCategory(id, data);
};

const deleteItemSubCategory = async (id) => {
  return await itemSubCategoryRepository.deleteItemSubCategory(id);
};

module.exports = { createItemSubCategory, getItemSubCategories, getItemSubCategoryById, updateItemSubCategory, deleteItemSubCategory };

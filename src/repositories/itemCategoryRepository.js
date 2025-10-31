const db = require('../models'); 
const ItemCategory = db.ItemCategory;

const createItemCategory = async (data) => {
  return await ItemCategory.create(data);
};

const getItemCategories = async () => {
  return await ItemCategory.findAll();
};

const getItemCategoryById = async (id) => {
  return await ItemCategory.findByPk(id);
};

const updateItemCategory = async (id, data) => {
  const category = await ItemCategory.findByPk(id);
  if (!category) throw new Error('ItemCategory not found');
  return await category.update(data);
};

const deleteItemCategory = async (id) => {
  const category = await ItemCategory.findByPk(id);
  if (!category) throw new Error('ItemCategory not found');
  return await category.destroy();
};

module.exports = { createItemCategory, getItemCategories, getItemCategoryById, updateItemCategory, deleteItemCategory };

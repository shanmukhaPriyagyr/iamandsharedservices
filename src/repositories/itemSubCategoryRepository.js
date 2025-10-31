const db = require('../models'); 
const ItemSubCategory = db.ItemSubCategory;
const ItemCategory = db.ItemCategory;

const createItemSubCategory = async (data) => {
  return await ItemSubCategory.create(data);
};

const getItemSubCategories = async () => {
  return await ItemSubCategory.findAll({
    include: [{ model: ItemCategory, as: 'category' }]
  });
};

const getItemSubCategoryById = async (id) => {
  return await ItemSubCategory.findByPk(id, {
    include: [{ model: ItemCategory, as: 'category' }]
  });
};

const updateItemSubCategory = async (id, data) => {
  const subcategory = await ItemSubCategory.findByPk(id);
  if (!subcategory) throw new Error('ItemSubCategory not found');
  return await subcategory.update(data);
};

const deleteItemSubCategory = async (id) => {
  const subcategory = await ItemSubCategory.findByPk(id);
  if (!subcategory) throw new Error('ItemSubCategory not found');
  return await subcategory.destroy();
};

module.exports = { createItemSubCategory, getItemSubCategories, getItemSubCategoryById, updateItemSubCategory, deleteItemSubCategory };

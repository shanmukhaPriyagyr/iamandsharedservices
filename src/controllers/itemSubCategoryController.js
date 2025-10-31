const itemSubCategoryService = require('../services/itemSubCategoryService');

const createItemSubCategory = async (req, res, next) => {
  try {
    const subcategory = await itemSubCategoryService.createItemSubCategory(req.body);
    res.status(201).json(subcategory);
  } catch (error) {
    next(error);
  }
};

const getItemSubCategories = async (req, res, next) => {
  try {
    const subcategories = await itemSubCategoryService.getItemSubCategories();
    res.json(subcategories);
  } catch (error) {
    next(error);
  }
};

const getItemSubCategoryById = async (req, res, next) => {
  try {
    const subcategory = await itemSubCategoryService.getItemSubCategoryById(req.params.id);
    if (!subcategory) return res.status(404).json({ message: 'ItemSubCategory not found' });
    res.json(subcategory);
  } catch (error) {
    next(error);
  }
};

const updateItemSubCategory = async (req, res, next) => {
  try {
    const subcategory = await itemSubCategoryService.updateItemSubCategory(req.params.id, req.body);
    res.json(subcategory);
  } catch (error) {
    next(error);
  }
};

const deleteItemSubCategory = async (req, res, next) => {
  try {
    await itemSubCategoryService.deleteItemSubCategory(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

module.exports = { createItemSubCategory, getItemSubCategories, getItemSubCategoryById, updateItemSubCategory, deleteItemSubCategory };

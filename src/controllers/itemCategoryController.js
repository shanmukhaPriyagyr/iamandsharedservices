const itemCategoryService = require('../services/itemCategoryService');

const createItemCategory = async (req, res, next) => {
  try {
    const category = await itemCategoryService.createItemCategory(req.body);
    res.status(201).json(category);
  } catch (error) {
    next(error);
  }
};

const getItemCategories = async (req, res, next) => {
  try {
    const categories = await itemCategoryService.getItemCategories();
    res.json(categories);
  } catch (error) {
    next(error);
  }
};

const getItemCategoryById = async (req, res, next) => {
  try {
    const category = await itemCategoryService.getItemCategoryById(req.params.id);
    if (!category) return res.status(404).json({ message: 'ItemCategory not found' });
    res.json(category);
  } catch (error) {
    next(error);
  }
};

const updateItemCategory = async (req, res, next) => {
  try {
    const category = await itemCategoryService.updateItemCategory(req.params.id, req.body);
    res.json(category);
  } catch (error) {
    next(error);
  }
};

const deleteItemCategory = async (req, res, next) => {
  try {
    await itemCategoryService.deleteItemCategory(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

module.exports = { createItemCategory, getItemCategories, getItemCategoryById, updateItemCategory, deleteItemCategory };

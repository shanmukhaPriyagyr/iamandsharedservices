const menuService = require('../services/menuService');

const createMenu = async (req, res, next) => {
  try {
    const menu = await menuService.createMenu(req.body);
    res.status(201).json(menu);
  } catch (error) {
    next(error);
  }
};

const getMenus = async (req, res, next) => {
  try {
    const menus = await menuService.getMenus();
    res.json(menus);
  } catch (error) {
    next(error);
  }
};

const updateMenu = async (req, res, next) => {
  try {
    const menu = await menuService.updateMenu(req.params.id, req.body);
    res.json(menu);
  } catch (error) {
    next(error);
  }
};

const deleteMenu = async (req, res, next) => {
  try {
    await menuService.deleteMenu(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

const getMenuById = async (req, res, next) => {
  try {
    const menu = await menuService.getMenuById(req.params.id);
    if (!menu) {
      return res.status(404).json({ message: 'Menu not found' });
    }
    res.json(menu);
  } catch (error) {
    next(error);
  }
};

module.exports = { createMenu, getMenus, updateMenu, deleteMenu, getMenuById };

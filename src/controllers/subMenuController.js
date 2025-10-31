const subMenuService = require('../services/subMenuService');

const createSubMenu = async (req, res, next) => {
  try {
    const subMenu = await subMenuService.createSubMenu(req.body);
    res.status(201).json(subMenu);
  } catch (error) {
    next(error);
  }
};

const getSubMenus = async (req, res, next) => {
  try {
    const subMenus = await subMenuService.getSubMenus();
    res.json(subMenus);
  } catch (error) {
    next(error);
  }
};

const updateSubMenu = async (req, res, next) => {
  try {
    const subMenu = await subMenuService.updateSubMenu(req.params.id, req.body);
    res.json(subMenu);
  } catch (error) {
    next(error);
  }
};

const deleteSubMenu = async (req, res, next) => {
  try {
    await subMenuService.deleteSubMenu(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

const getSubMenuById = async (req, res, next) => {
  try {
    const subMenu = await subMenuService.getSubMenuById(req.params.id);
    if (!subMenu) {
      return res.status(404).json({ message: 'SubMenu not found' });
    }
    res.json(subMenu);
  } catch (error) {
    next(error);
  }
};

module.exports = { createSubMenu, getSubMenus, updateSubMenu, deleteSubMenu, getSubMenuById };

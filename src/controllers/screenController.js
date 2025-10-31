const screenService = require('../services/screenService');

const createScreen = async (req, res, next) => {
  try {
    const screen = await screenService.createScreen(req.body);
    res.status(201).json(screen);
  } catch (error) {
    next(error);
  }
};

const getScreens = async (req, res, next) => {
  try {
    const screens = await screenService.getScreens();
    res.json(screens);
  } catch (error) {
    next(error);
  }
};

const updateScreen = async (req, res, next) => {
  try {
    const screen = await screenService.updateScreen(req.params.id, req.body);
    res.json(screen);
  } catch (error) {
    next(error);
  }
};

const deleteScreen = async (req, res, next) => {
  try {
    await screenService.deleteScreen(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

const getScreenById = async (req, res, next) => {
  try {
    const screen = await screenService.getScreenById(req.params.id);
    if (!screen) {
      return res.status(404).json({ message: 'Screen not found' });
    }
    res.json(screen);
  } catch (error) {
    next(error);
  }
};

module.exports = { createScreen, getScreens, updateScreen, deleteScreen, getScreenById };

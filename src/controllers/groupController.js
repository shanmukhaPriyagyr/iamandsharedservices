const groupService = require('../services/groupService');

const createGroup = async (req, res, next) => {
  try {
    const group = await groupService.createGroup(req.body);
    res.status(201).json(group);
  } catch (error) {
    next(error);
  }
};

const getGroups = async (req, res, next) => {
  try {
    const Groups = await groupService.getGroups();
    res.json(Groups);
  } catch (error) {
    next(error);
  }
};

const updateGroup = async (req, res, next) => {
  try {
    const group = await groupService.updateGroup(req.params.id, req.body);
    res.json(group);
  } catch (error) {
    next(error);
  }
};

const deleteGroup = async (req, res, next) => {
  try {
    await groupService.deleteGroup(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

const getGroupById = async (req, res, next) => {
    try {
      const group = await groupService.getGroupById(req.params.id);
      if (!group) {
        return res.status(404).json({ message: 'Group not found' });
      }
      res.status(200).json(group);
    } catch (error) {
      next(error);
    }
};

module.exports = { createGroup, getGroups, updateGroup, deleteGroup, getGroupById };

const staffPermissionService = require('../services/staffPermissionService');

const createStaffPermission = async (req, res, next) => {
  try {
    const staffPermission = await staffPermissionService.createStaffPermission(req.body);
    res.status(201).json(staffPermission);
  } catch (error) {
    next(error);
  }
};

const getStaffPermissions = async (req, res, next) => {
  try {
    const staffPermissions = await staffPermissionService.getStaffPermissions();
    res.status(200).json(staffPermissions);
  } catch (error) {
    next(error);
  }
};

const getStaffPermissionById = async (req, res, next) => {
  try {
    const staffPermission = await staffPermissionService.getStaffPermissionById(req.params.id);
    if (!staffPermission) {
      return res.status(404).json({ message: 'StaffPermission not found' });
    }
    res.status(200).json(staffPermission);
  } catch (error) {
    next(error);
  }
};

const updateStaffPermission = async (req, res, next) => {
  try {
    const staffPermission = await staffPermissionService.updateStaffPermission(req.params.id, req.body);
    res.status(200).json(staffPermission);
  } catch (error) {
    next(error);
  }
};

const deleteStaffPermission = async (req, res, next) => {
  try {
    await staffPermissionService.deleteStaffPermission(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createStaffPermission,
  getStaffPermissions,
  getStaffPermissionById,
  updateStaffPermission,
  deleteStaffPermission,
};

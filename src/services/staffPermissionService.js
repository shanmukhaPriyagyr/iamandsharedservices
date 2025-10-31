const staffPermissionRepository = require('../repositories/staffPermissionRepository');

const createStaffPermission = async (data) => {
  return await staffPermissionRepository.createStaffPermission(data);
};

const getStaffPermissions = async () => {
  return await staffPermissionRepository.getStaffPermissions();
};

const getStaffPermissionById = async (id) => {
  return await staffPermissionRepository.getStaffPermissionById(id);
};

const updateStaffPermission = async (id, data) => {
  return await staffPermissionRepository.updateStaffPermission(id, data);
};

const deleteStaffPermission = async (id) => {
  return await staffPermissionRepository.deleteStaffPermission(id);
};

module.exports = {
  createStaffPermission,
  getStaffPermissions,
  getStaffPermissionById,
  updateStaffPermission,
  deleteStaffPermission,
};

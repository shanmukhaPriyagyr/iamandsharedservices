const db = require('../models'); 
const StaffPermission = db.StaffPermission;

const createStaffPermission = async (data) => {
  return await StaffPermission.create(data);
};

const getStaffPermissions = async () => {
  return await StaffPermission.findAll();
};

const getStaffPermissionById = async (id) => {
  return await StaffPermission.findByPk(id);
};

const updateStaffPermission = async (id, data) => {
  const staffPermission = await StaffPermission.findByPk(id);
  if (!staffPermission) throw new Error('StaffPermission not found');
  return await staffPermission.update(data);
};

const deleteStaffPermission = async (id) => {
  const staffPermission = await StaffPermission.findByPk(id);
  if (!staffPermission) throw new Error('StaffPermission not found');
  return await staffPermission.destroy();
};

module.exports = {
  createStaffPermission,
  getStaffPermissions,
  getStaffPermissionById,
  updateStaffPermission,
  deleteStaffPermission,
};

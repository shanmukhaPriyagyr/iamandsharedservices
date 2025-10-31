const staffRoleRepository = require('../repositories/staffRoleRepository');

const createStaffRole = async (staffData) => {
    return await staffRoleRepository.createStaffRole(staffData);
  };

  const fetchStaffRole = async (staffDesignation) => {
    return await staffRoleRepository.fetchStaffRole(staffDesignation);
  };


  const updateStaffRole = async (id, roleName) => {
    return await staffRoleRepository.updateStaffRole(id, roleName);
  };








  const deleteStaffRole = async (id) => {
    return await staffRoleRepository.deleteStaffRole(id);
  };

  const getModuleWiseStaffCount = async (req) => {
    return await staffRoleRepository.getModuleWiseStaffCount(req);
  };

module.exports = { createStaffRole, fetchStaffRole, updateStaffRole, deleteStaffRole, getModuleWiseStaffCount };






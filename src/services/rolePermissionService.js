const rolePermissionRepository = require('../repositories/rolePermissionRepository');

const createRolePermission = async (data) => {
  return await rolePermissionRepository.createRolePermission(data);
};

const getRolePermissions = async () => {
  return await rolePermissionRepository.getRolePermissions();
};

const getRolePermissionById = async (id) => {
  return await rolePermissionRepository.getRolePermissionById(id);
};

const getRolePermissionByRoleId = async (id) => {
  return await rolePermissionRepository.getRolePermissionByRoleId(id);
};

const updateRolePermission = async (id, data) => {
  return await rolePermissionRepository.updateRolePermission(id, data);
};

const deleteRolePermission = async (id) => {
  return await rolePermissionRepository.deleteRolePermission(id);
};

const getRolePermissionWithEntity = async (rolePermissionId) => {
  return await rolePermissionRepository.getRolePermissionWithEntity(rolePermissionId);
};

const getRolePermissionsHierarchy = async (roleId) => {
  return await rolePermissionRepository.getRolePermissionsHierarchy(roleId);
};

const getRoleEffectivePermissions = async (staffId, roleId) => {
  return await rolePermissionRepository.getRoleEffectivePermissions(staffId, roleId);
};

const getSideBarMenus = async (user) => {
  return await rolePermissionRepository.getSideBarMenus(user);
};

const getSideBarMenusByStaffId = async (staff_id) => {
  return await rolePermissionRepository.getSideBarMenusByStaffId(staff_id);
};

const getOverAllPermissionsByStaffId = async (staff_id) => {
  return await rolePermissionRepository.getOverAllPermissionsByStaffId(staff_id);
};

const getScreensByModuleId = async (user, module_id) => {
  return await rolePermissionRepository.getScreensByModuleId(user, module_id);
};

const getScreensBySubModuleId = async (user, submodule_id) => {
  return await rolePermissionRepository.getScreensBySubModuleId(user, submodule_id);
};

const getScreens = async (user, module_id, submodule_id) => {
  try {
    if (submodule_id) {
      // Case 1: Fetch screens by submodule_id
      return await rolePermissionRepository.getScreens(user, module_id, submodule_id);
    }
    // Case 2: Fallback to fetching screens by module_id
    return await rolePermissionRepository.getScreens(user, module_id, null);
  } catch (error) {
    // Handle errors gracefully
    throw new Error(`Failed to fetch screens: ${error.message}`);
  }
};

const getOnlyScreens = async (user, module_id, submodule_id) => {
  try {
    if (submodule_id) {
      // Case 1: Fetch screens by submodule_id
      return await rolePermissionRepository.getOnlyScreens(user, module_id, submodule_id);
    }
    // Case 2: Fallback to fetching screens by module_id
    return await rolePermissionRepository.getOnlyScreens(user, module_id, null);
  } catch (error) {
    // Handle errors gracefully
    throw new Error(`Failed to fetch screens: ${error.message}`);
  }
};


const getMenusByScreenId = async (user, screen_id) => {
  return await rolePermissionRepository.getMenusByScreenId(user, screen_id);
};

const getSubMenusByMenuId = async (user, menu_id) => {
  return await rolePermissionRepository.getSubMenusByMenuId(user, menu_id);
};

const getPermissionsByEntityType = async (entityType, entityId = null, user, role_id) => {
  return await rolePermissionRepository.getPermissionsByEntityType(entityType, entityId, user, role_id);
};



module.exports = {
  createRolePermission,
  getRolePermissions,
  getRolePermissionById,
  updateRolePermission,
  deleteRolePermission,
  getRolePermissionWithEntity,
  getRolePermissionsHierarchy,
  getRoleEffectivePermissions,
  getSideBarMenus,
  getSideBarMenusByStaffId,
  getOverAllPermissionsByStaffId,
  getScreensByModuleId,
  getScreensBySubModuleId,
  getScreens,
  getMenusByScreenId,
  getSubMenusByMenuId,
  getPermissionsByEntityType,
  getOnlyScreens,
  getRolePermissionByRoleId
};

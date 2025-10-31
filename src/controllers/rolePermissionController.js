const rolePermissionService = require('../services/rolePermissionService');

const createRolePermission = async (req, res, next) => {
  try {
    const rolePermission = await rolePermissionService.createRolePermission(req.body);
    res.status(201).json(rolePermission);
  } catch (error) {
    next(error);
  }
};

const getRolePermissions = async (req, res, next) => {
  try {
    const rolePermissions = await rolePermissionService.getRolePermissions();
    res.status(200).json(rolePermissions);
  } catch (error) {
    next(error);
  }
};

const getRolePermissionById = async (req, res, next) => {
  try {
    const rolePermission = await rolePermissionService.getRolePermissionById(req.params.id);
    if (!rolePermission) {
      return res.status(404).json({ message: 'RolePermission not found' });
    }
    res.status(200).json(rolePermission);
  } catch (error) {
    next(error);
  }
};

const getRolePermissionByRoleId = async (req, res, next) => {
  try {
    const rolePermission = await rolePermissionService.getRolePermissionByRoleId(req.params.id);
    if (!rolePermission) {
      return res.status(404).json({ message: 'RolePermission not found' });
    }
    res.status(200).json(rolePermission);
  } catch (error) {
    next(error);
  }
};

const updateRolePermission = async (req, res, next) => {
  try {
    const rolePermission = await rolePermissionService.updateRolePermission(req.params.id, req.body);
    res.status(200).json(rolePermission);
  } catch (error) {
    next(error);
  }
};

const deleteRolePermission = async (req, res, next) => {
  try {
    await rolePermissionService.deleteRolePermission(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

const getRolePermissionWithEntity = async (req, res, next) => {
  try {
    const rolePermission = await rolePermissionService.getRolePermissionWithEntity(req.params.rolePermissionId);
    if (!rolePermission) {
      return res.status(404).json({ error: 'RolePermission not found' });
    }
    res.status(200).json(rolePermission);
  } catch (error) {
    next(error);
  }
};

const getRolePermissionsHierarchy = async (req, res, next) => {
  try {
    const rolePermission = await rolePermissionService.getRolePermissionsHierarchy(req.params.roleId);
    res.status(200).json(rolePermission);
  } catch (error) {
    next(error);
  }
};

const getRoleEffectivePermissions = async (req, res, next) => {
  try {
    const rolePermission = await rolePermissionService.getRoleEffectivePermissions(req.params.roleId);
    res.status(200).json(rolePermission);
  } catch (error) {
    next(error);
  }
};

const getSideBarMenus = async (req, res, next) => {
  try {
    const menus = await rolePermissionService.getSideBarMenus(req.user);
    if (!menus) {
      return res.status(404).json({ message: 'Menus not found' });
    }
    res.status(200).json(menus);
  } catch (error) {
    next(error);
  }
};

const getSideBarMenusByStaffId = async (req, res, next) => {
  try {
    const menus = await rolePermissionService.getSideBarMenusByStaffId(req.params.staff_id);
    res.status(200).json(menus);
  } catch (error) {
    next(error);
  }
};

const getOverAllPermissionsByStaffId = async (req, res, next) => {
  try {
    const permissions = await rolePermissionService.getOverAllPermissionsByStaffId(req.params.staff_id);
    res.status(200).json(permissions);
  } catch (error) {
    next(error);
  }
};

const getScreensByModuleId = async (req, res, next) => {
  try {
    const screens = await rolePermissionService.getScreensByModuleId(req.user, req.params.module_id);
    res.status(200).json(screens);
  } catch (error) {
    next(error);
  }
};

const getScreensBySubModuleId = async (req, res, next) => {
  try {
    const screens = await rolePermissionService.getScreensBySubModuleId(req.user, req.params.submodule_id);
    res.status(200).json(screens);
  } catch (error) {
    next(error);
  }
};

const getScreens = async (req, res, next) => {
  try {
    const { module_id, submodule_id } = req.params;

    // Call the service to fetch screens dynamically
    const screens = await rolePermissionService.getScreens(req.user, module_id, submodule_id);

    res.status(200).json(screens);
  } catch (error) {
    next(error);
  }
};

const getOnlyScreens = async (req, res, next) => {
  try {
    const { module_id, submodule_id } = req.params;

    // Call the service to fetch screens dynamically
    const screens = await rolePermissionService.getOnlyScreens(req.user, module_id, submodule_id);

    res.status(200).json(screens);
  } catch (error) {
    next(error);
  }
};


const getMenusByScreenId = async (req, res, next) => {
  try {
    const menus = await rolePermissionService.getMenusByScreenId(req.user, req.params.screen_id);
    res.status(200).json(menus);
  } catch (error) {
    next(error);
  }
};

const getSubMenusByMenuId = async (req, res, next) => {
  try {
    const subMenus = await rolePermissionService.getSubMenusByMenuId(req.user, req.params.menu_id);
    res.status(200).json(subMenus);
  } catch (error) {
    next(error);
  }
};

const getPermissionsByEntityType = async (req, res, next) => {
  try {
    const { entityType, entityId } = req.params; // Extract entityType and entityId from request parameters
    const permissions = await rolePermissionService.getPermissionsByEntityType(entityType, entityId, req.user, req.query.role_id);
    res.status(200).json(permissions);
  } catch (error) {
    next(error);
  }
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

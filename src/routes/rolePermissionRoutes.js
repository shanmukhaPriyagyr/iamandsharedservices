const express = require('express');
const rolePermissionController = require('../controllers/rolePermissionController');

const router = express.Router();

router.post('/', rolePermissionController.createRolePermission);
router.get('/', rolePermissionController.getRolePermissions);
router.get('/:id', rolePermissionController.getRolePermissionById);
router.get('/role/:id', rolePermissionController.getRolePermissionByRoleId);
router.put('/:id', rolePermissionController.updateRolePermission);
router.delete('/:id', rolePermissionController.deleteRolePermission);
// router.get('/getRolePermissionWithEntity/:rolePermissionId', rolePermissionController.getRolePermissionWithEntity);
// router.get('/getRolePermissionsHierarchy/:roleId', rolePermissionController.getRolePermissionsHierarchy);
router.get('/getSideBarMenus', rolePermissionController.getSideBarMenus);
router.get('/getSideBarMenusByStaffId/:staff_id', rolePermissionController.getSideBarMenusByStaffId);
router.get('/getOverAllPermissionsByStaffId/:staff_id', rolePermissionController.getOverAllPermissionsByStaffId);
router.get('/getScreensByModuleId/:module_id', rolePermissionController.getScreensByModuleId);
router.get('/getScreensBySubModuleId/:submodule_id', rolePermissionController.getScreensBySubModuleId);
// Route to fetch screens (dynamically handles module_id and submodule_id)
router.get('/screens/:module_id/:submodule_id?', rolePermissionController.getScreens);
router.get('/getOnlyScreens/:module_id/:submodule_id?', rolePermissionController.getOnlyScreens);
router.get('/getMenusByScreenId/:screen_id', rolePermissionController.getMenusByScreenId);
router.get('/getSubMenusByMenuId/:menu_id', rolePermissionController.getSubMenusByMenuId);
// Route for fetching permissions by entityType and optional entityId
router.get('/permissions/:entityType/:entityId?', rolePermissionController.getPermissionsByEntityType);

module.exports = router;

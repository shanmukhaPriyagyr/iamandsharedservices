const express = require('express');
const staffPermissionController = require('../controllers/staffPermissionController');

const router = express.Router();

router.post('/', staffPermissionController.createStaffPermission);
router.get('/', staffPermissionController.getStaffPermissions);
router.get('/:id', staffPermissionController.getStaffPermissionById);
router.put('/:id', staffPermissionController.updateStaffPermission);
router.delete('/:id', staffPermissionController.deleteStaffPermission);

module.exports = router;

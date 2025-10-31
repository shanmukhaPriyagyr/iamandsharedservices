const express = require('express');
const staffRoleController = require('../controllers/staffRoleController');
const router = express.Router();

router.post('/createStaffRole', staffRoleController.createStaffRole);

router.get('/fetchStaffRole', staffRoleController.fetchStaffRole);
router.get('/getModuleWiseStaffCount', staffRoleController.getModuleWiseStaffCount);
// router.put('/updateStaff', staffController.updateStaff);



// router.delete('/deleteStaff', staffController.deleteStaff);

module.exports = router;
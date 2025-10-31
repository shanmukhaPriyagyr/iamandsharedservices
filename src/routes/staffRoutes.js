const express = require('express');
const staffController = require('../controllers/staffController');
const router = express.Router();

router.post('/createStaff', staffController.createStaff);

router.get('/fetchStaff', staffController.fetchStaff);
router.put('/updateStaff', staffController.updateStaff);



router.put('/cancelStaff', staffController.cancelStaff);
router.post('/createLeave', staffController.createLeave);
router.get('/fetchLeave', staffController.fetchLeave);


router.put('/cancelLeave', staffController.cancelLeave);
router.post('/createRoster', staffController.createRoster);
router.get('/fetchRoster', staffController.fetchRoster);
router.put('/updateRoster', staffController.updateRoster);
router.put('/cancelRoster', staffController.cancelRoster);

router.post('/createAttendance', staffController.createAttendance);

router.get('/fetchAttendance', staffController.fetchAttendance);

router.put('/cancelAttendance', staffController.cancelAttendance);




router.put('/updateAttendance', staffController.updateAttendance);

router.post('/createHoliday', staffController.createHoliday);
router.get('/fetchHoliday', staffController.fetchHoliday);

router.put('/updateHoliday', staffController.updateHoliday);
router.put('/cancelHoliday', staffController.cancelHoliday);
router.delete('/deleteHolidayById/:id', staffController.deleteHolidayById);
router.delete('/deleteShiftMasterById/:id', staffController.deleteShiftMasterById);
router.delete('/deleteLeaveMasterById/:id', staffController.deleteLeaveMasterById);

router.post('/createLeaveMaster', staffController.createLeaveMaster);
router.get('/fetchLeaveMaster', staffController.fetchLeaveMaster);
router.put('/updateLeaveMaster', staffController.updateLeaveMaster);
router.put('/cancelLeaveMaster', staffController.cancelLeaveMaster);
router.post('/createShiftMaster', staffController.createShiftMaster);
router.get('/fetchShiftMaster', staffController.fetchShiftMaster);

router.put('/updateShiftMaster', staffController.updateShiftMaster);
router.put('/cancelShiftMaster', staffController.cancelShiftMaster);

router.get('/getStaffById', staffController.getStaffById);




router.get('/getStaffByDepartmentId', staffController.getStaffByDepartmentId);







module.exports = router;
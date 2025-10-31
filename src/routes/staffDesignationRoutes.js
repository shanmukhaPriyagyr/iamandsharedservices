const express = require('express');
const staffDesignationController = require('../controllers/staffDesignationController');
const router = express.Router();

router.post('/createStaffDesignation', staffDesignationController.createStaffDesignation);

router.get('/fetchStaffDesignation', staffDesignationController.fetchStaffDesignation);
router.get('/getStaffDesignation/:id', staffDesignationController.getStaffDesignation); // Get By ID
router.put('/updateStaffDesignation/:id', staffDesignationController.updateStaffDesignation);  // Update
router.delete('/deleteStaffDesignation/:id', staffDesignationController.deleteStaffDesignation); // Delete

module.exports = router;
const express = require('express');
const hospitalLocationController = require('../controllers/hospitalLocationController');

const router = express.Router();

router.post('/', hospitalLocationController.createHospitalLocation); // Create
router.get('/', hospitalLocationController.getHospitalLocations);    // Get All
router.get('/:id', hospitalLocationController.getHospitalLocationById); // Get By ID
router.put('/:id', hospitalLocationController.updateHospitalLocation);  // Update
router.delete('/:id', hospitalLocationController.deleteHospitalLocation); // Delete

module.exports = router;
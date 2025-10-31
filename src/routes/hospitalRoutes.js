const express = require('express');
const hospitalController = require('../controllers/hospitalController');

const router = express.Router();

router.post('/', hospitalController.createHospital);           // Create a new hospital
router.get('/', hospitalController.getHospitals);              // Get all hospitals
router.get('/:id', hospitalController.getHospitalById);        // Get a specific hospital by ID
router.put('/:id', hospitalController.updateHospital);         // Update a hospital by ID
router.delete('/:id', hospitalController.deleteHospital);      // Delete a hospital by ID

module.exports = router;

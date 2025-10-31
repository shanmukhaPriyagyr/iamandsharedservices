const express = require('express');
const router = express.Router();
const infectionController = require('../controllers/infectionController');
router.post('/createPatientInfection', infectionController.createPatientInfection);
router.get('/fetchPatientInfection', infectionController.fetchPatientInfection);

router.post('/createStaffInfection', infectionController.createStaffInfection);
router.get('/fetchStaffInfection', infectionController.fetchStaffInfection);



router.put('/updatePatientInfection/:id', infectionController.updatePatientInfection);
router.put('/updateStaffInfection/:id', infectionController.updateStaffInfection);
module.exports = router;
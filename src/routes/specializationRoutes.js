const express = require('express');
const specializationController = require('../controllers/specializationController');
const router = express.Router();

router.post('/createSpecialization', specializationController.createSpecialization);

router.get('/fetchSpecialization', specializationController.fetchSpecialization);


router.get('/getSpecializationById/:id', specializationController.getSpecializationById); // Get By ID
router.put('/updateSpecialization/:id', specializationController.updateSpecialization);  // Update
router.delete('/deleteSpecialization/:id', specializationController.deleteSpecialization); // Delete

module.exports = router;
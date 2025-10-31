const express = require('express');
const modalityController = require('../controllers/modalityController');
const router = express.Router();
router.post('/createModality', modalityController.createModality);           // Create a new department
router.get('/getModality', modalityController.getModality);              // Get all departments
// router.get('/:id', modalityController.getDepartmentById);        // Get a specific department by ID
router.put('/:id', modalityController.updateModality);         // Update a department by ID
router.delete('/:id', modalityController.deleteModality);      // Delete a department by ID



router.post('/createRadiologyModalityScheduling', modalityController.createRadiologyModalityScheduling);
router.get('/fetchRadiologyModalitySchedulingByModality', modalityController.fetchRadiologyModalitySchedulingByModality);
router.get('/fetchRadiologyModalityScheduling', modalityController.fetchRadiologyModalityScheduling);


router.post('/createModaServMapping', modalityController.createModaServMapping);


router.get('/fetchModaServMapping', modalityController.fetchModaServMapping);


module.exports = router;
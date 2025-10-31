const express = require('express');
const moduleController = require('../controllers/moduleController');

const router = express.Router();

router.post('/', moduleController.createModule);           // Create a new module
router.get('/', moduleController.getModules);              // Get all modules
router.get('/getEntireMenus', moduleController.getEntireMenus);              // Get all modules
router.get('/:id', moduleController.getModuleById);        // Get a specific module by ID
router.put('/:id', moduleController.updateModule);         // Update a module by ID
router.delete('/:id', moduleController.deleteModule);      // Delete a module by ID

module.exports = router;

const express = require('express');
const subModuleController = require('../controllers/subModuleController');

const router = express.Router();

router.post('/', subModuleController.createSubModule);           // Create a new submodule
router.get('/', subModuleController.getSubModules);              // Get all submodules
router.get('/:id', subModuleController.getSubModuleById);        // Get a specific submodule by ID
router.put('/:id', subModuleController.updateSubModule);         // Update a submodule by ID
router.delete('/:id', subModuleController.deleteSubModule);      // Delete a submodule by ID

module.exports = router;

const express = require('express');
const subdepartmentController = require('../controllers/subDepartmentController');
const router = express.Router();
router.post('/createSubDepartment', subdepartmentController.createSubDepartment);           // Create a new department
router.get('/getSubDepartments', subdepartmentController.getSubDepartments);              // Get all departments
// router.get('/:id', subdepartmentController.getDepartmentById);        // Get a specific department by ID
router.put('updateSubDepartment/:id', subdepartmentController.updateSubDepartment);         // Update a department by ID
router.delete('/:id', subdepartmentController.deleteSubDepartment);      // Delete a department by ID

module.exports = router;


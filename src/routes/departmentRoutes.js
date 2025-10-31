const express = require('express');
const departmentController = require('../controllers/departmentController');
const router = express.Router();
router.post('/createDepartment', departmentController.createDepartment);           // Create a new department
router.get('/getDepartments', departmentController.getDepartments);              // Get all departments
// router.get('/:id', departmentController.getDepartmentById);        // Get a specific department by ID
router.put('/:id', departmentController.updateDepartment);         // Update a department by ID
router.delete('/:id', departmentController.deleteDepartment);      // Delete a department by ID



router.post('/createDepartmentRole', departmentController.createDepartmentRole);
router.get('/getDepartmentRole', departmentController.getDepartmentRole);
// router.get('/:id', departmentController.getDepartmentById);


router.put('/updateDepartmentRole/:id', departmentController.updateDepartmentRole);


router.delete('/deleteDepartmentRole/:id', departmentController.deleteDepartmentRole); 




module.exports = router;
const subdepartmentService = require('../services/subDepartmentService');

const createSubDepartment = async (req, res, next) => {
  try {
    const subdepartment = await subdepartmentService.createSubDepartment(req.body);
    res.status(201).json(subdepartment);
  } catch (error) {
    next(error);
  }
};

const getSubDepartments = async (req, res, next) => {
  try {
    const { hospital_id, unit_id, department_id } = req.query; // Extract query parameters
    if (!hospital_id || !unit_id || !department_id) {
      return res.status(400).json({ message: 'Bad Request: hospital_id and unit_id are required.' });
    }





    const subdepartments = await subdepartmentService.getSubDepartments({ hospital_id, unit_id, department_id });
    if (subdepartments && subdepartments.length > 0) {
      res.json(subdepartments);
    } else {
      res.status(404).json({ message: 'No sub departments found for the given hospital_id and unit_id' });
    }
  } catch (error) {
    next(error);
  }
};


const updateSubDepartment = async (req, res, next) => {
  try {
    const subdepartment = await subdepartmentService.updateSubDepartment(req.params.id, req.body);
    res.json(subdepartment);
  } catch (error) {
    next(error);
  }
};

const deleteSubDepartment = async (req, res, next) => {
  try {
    await subdepartmentService.deleteSubDepartment(req.params.id);
    res.status(201).json("Success");
  } catch (error) {
    next(error);
  }
};

// const getDepartmentById = async (req, res, next) => {
//     try {
//       const department = await departmentService.getDepartmentById(req.params.id);
//       if (!department) {
//         return res.status(404).json({ message: 'Department not found' });
//       }
//       res.status(200).json(department);
//     } catch (error) {
//       next(error);
//     }
// };

module.exports = { createSubDepartment, getSubDepartments, updateSubDepartment, deleteSubDepartment };

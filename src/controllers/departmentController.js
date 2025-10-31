const departmentService = require('../services/departmentService');

const createDepartment = async (req, res, next) => {
  try {
    const department = await departmentService.createDepartment(req.body);
    res.status(201).json(department);
  } catch (error) {
    next(error);
  }
};

const getDepartments = async (req, res, next) => {
  try {
    const { hospital_id, unit_id } = req.query; // Extract query parameters
    if (!hospital_id || !unit_id) {
      return res.status(400).json({ message: 'Bad Request: hospital_id and unit_id are required.' });
    }





    const departments = await departmentService.getDepartments({ hospital_id, unit_id });
    if (departments && departments.length > 0) {
      res.json(departments);
    } else {
      res.status(404).json({ message: 'No departments found for the given hospital_id and unit_id' });
    }
  } catch (error) {
    next(error);
  }
};


const updateDepartment = async (req, res, next) => {
  try {
    const department = await departmentService.updateDepartment(req.params.id, req.body);
    res.json(department);
  } catch (error) {
    next(error);
  }
};

const deleteDepartment = async (req, res, next) => {
  try {
    await departmentService.deleteDepartment(req.params.id);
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


const createDepartmentRole = async (req, res, next) => {
  try {
    const departmentRole = await departmentService.createDepartmentRole(req.body);
    res.status(201).json(departmentRole);
  } catch (error) {
    next(error);
  }
};

const getDepartmentRole = async (req, res, next) => {
  try {
    const { hospital_id, unit_id } = req.query; // Extract query parameters
    if (!hospital_id || !unit_id) {
      return res.status(400).json({ message: 'Bad Request: hospital_id and unit_id are required.' });
    }





    const departmentRole = await departmentService.getDepartmentRole({ hospital_id, unit_id });
    if (departmentRole && departmentRole.length > 0) {
      res.json(departmentRole);
    } else {
      res.status(404).json({ message: 'No departmentRole found for the given hospital_id and unit_id' });
    }
  } catch (error) {
    next(error);
  }
};


const updateDepartmentRole = async (req, res, next) => {
  try {
    const departmentRole = await departmentService.updateDepartmentRole(req.params.id, req.body);
    res.json(departmentRole);
  } catch (error) {
    next(error);
  }
};

const deleteDepartmentRole = async (req, res, next) => {
  try {
    await departmentService.deleteDepartmentRole(req.params.id);
    res.status(201).json("Success");
  } catch (error) {
    next(error);
  }
};





module.exports = { createDepartment, getDepartments, updateDepartment, deleteDepartment, createDepartmentRole, getDepartmentRole, updateDepartmentRole, deleteDepartmentRole };
const departmentRepository = require('../repositories/departmentRepository');

const createDepartment = async (data) => {
  return await departmentRepository.createDepartment(data);
};

const getDepartments = async (filters) => {
  return await departmentRepository.getDepartments(filters);
};


const updateDepartment = async (id, data) => {
  return await departmentRepository.updateDepartment(id, data);
};

const deleteDepartment = async (id) => {
  return await departmentRepository.deleteDepartment(id);
};

// const getDepartmentById = async (id) => {
//     return await departmentRepository.findById(id);
// };
const createDepartmentRole = async (data) => {
  return await departmentRepository.createDepartmentRole(data);
};

const getDepartmentRole = async (filters) => {
  return await departmentRepository.getDepartmentRole(filters);
};


const updateDepartmentRole = async (id, data) => {
  return await departmentRepository.updateDepartmentRole(id, data);
};

const deleteDepartmentRole = async (id) => {
  return await departmentRepository.deleteDepartmentRole(id);
};





module.exports = { createDepartment, getDepartments, updateDepartment, deleteDepartment, createDepartmentRole, getDepartmentRole, updateDepartmentRole, deleteDepartmentRole };
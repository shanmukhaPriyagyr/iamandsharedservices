const subdepartmentRepository = require('../repositories/subDepartmentRepository');

const createSubDepartment = async (data) => {
  return await subdepartmentRepository.createSubDepartment(data);
};

const getSubDepartments = async (filters) => {
  return await subdepartmentRepository.getSubDepartments(filters);
};


const updateSubDepartment = async (id, data) => {
  return await subdepartmentRepository.updateSubDepartment(id, data);
};

const deleteSubDepartment = async (id) => {
  return await subdepartmentRepository.deleteSubDepartment(id);
};

// const getDepartmentById = async (id) => {
//     return await departmentRepository.findById(id);
// };

module.exports = { createSubDepartment, getSubDepartments, updateSubDepartment, deleteSubDepartment };

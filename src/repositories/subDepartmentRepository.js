const db = require('../models');
const Department = db.Department;
const Hospital = db.Hospital;
const HospitalLocation = db.HospitalLocation;
const SubDepartment = db.SubDepartment;

const createSubDepartment = async (data) => {
  const { hospital_id, unit_id, department_id, sub_department_name, description, is_active } = data;

  // Check if the hospital exists
  const hospital = await Hospital.findByPk(hospital_id);
  if (!hospital) throw new Error('Invalid hospital');

  // Check if the department already exists
  const existingSubDepartment = await SubDepartment.findOne({
    where: {
      hospital_id,
      unit_id,
      department_id,
      sub_department_name,
    },
  });

  if (existingSubDepartment) {
    throw new Error('Sub department already exists');
  }

  // Create the department if it doesn't exist
  return await SubDepartment.create( data );
};


const getSubDepartments = async ({ hospital_id, unit_id, department_id }) => {
  const whereConditions = {};

  // Add conditions to the filter if parameters are provided
  if (hospital_id) {
    whereConditions.hospital_id = hospital_id;
  }
  if (unit_id) {
    whereConditions.unit_id = unit_id;
  }
  if (department_id) {
    whereConditions.department_id = department_id;
  }
  return await SubDepartment.findAll({
    where: whereConditions, // Apply filters dynamically
    include: [
      { model: Hospital, as: 'hospital' },
      { model: HospitalLocation, as: 'hospitalLocation' },
      { model: Department, as: 'departments' },
    ],
  });
};


const updateSubDepartment = async (id, data) => {
  const subdepartment = await SubDepartment.findByPk(id);
  if (!subdepartment) throw new Error('Sub department not found');

  const { hospital_id, unit_id, department_id, sub_department_name, description, is_active } = data;
  return await subdepartment.update({ hospital_id, unit_id, department_id, sub_department_name, description, is_active });
};

const deleteSubDepartment = async (id) => {
  const subdepartment = await SubDepartment.findByPk(id);
  if (!subdepartment) throw new Error('Sub department not found');
  return await subdepartment.destroy();
};

// const findById = async (id) => {
//   return await Department.findByPk(id, {
//     include: [{ model: Hospital, as: 'hospital' }, { model: HospitalLocation, as: 'hospitalLocation' },]
//   });
// };


module.exports = { createSubDepartment, getSubDepartments, updateSubDepartment, deleteSubDepartment };
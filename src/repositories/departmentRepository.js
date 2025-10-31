const db = require('../models');
const Department = db.Department;
const Hospital = db.Hospital;
const HospitalLocation = db.HospitalLocation;
const DepartmentRole = db.DepartmentRole;

const Role = db.Role;
const createDepartment = async (data) => {
  const { hospital_id, unit_id, name, description, is_active } = data;

  // Check if the hospital exists
  const hospital = await Hospital.findByPk(hospital_id);
  if (!hospital) throw new Error('Invalid hospital');

  // Check if the department already exists
  const existingDepartment = await Department.findOne({
    where: {
      hospital_id,
      unit_id,
      name,
    },
  });

  if (existingDepartment) {
    throw new Error('Department already exists');
  }

  // Create the department if it doesn't exist
  return await Department.create( data );
};


const getDepartments = async ({ hospital_id, unit_id }) => {
  const whereConditions = {};

  // Add conditions to the filter if parameters are provided
  if (hospital_id) {
    whereConditions.hospital_id = hospital_id;
  }
  if (unit_id) {
    whereConditions.unit_id = unit_id;
  }

  return await Department.findAll({
    where: whereConditions, // Apply filters dynamically
    include: [
      { model: Hospital, as: 'hospital' },
      { model: HospitalLocation, as: 'hospitalLocation' }, // Include HospitalLocation
    ],
  });
};


const updateDepartment = async (id, data) => {
  const department = await Department.findByPk(id);
  if (!department) throw new Error('Department not found');

  const { hospital_id, unit_id, name, description, is_active } = data;
  return await department.update(data);
};

const deleteDepartment = async (id) => {
  const department = await Department.findByPk(id);
  if (!department) throw new Error('Department not found');
  return await department.destroy();
};

// const findById = async (id) => {
//   return await Department.findByPk(id, {
//     include: [{ model: Hospital, as: 'hospital' }, { model: HospitalLocation, as: 'hospitalLocation' },]
//   });
// };
const createDepartmentRole = async (data) => {
  const { hospital_id, unit_id, department_id, department_name, role_id, role_name, description, is_active } = data;

  // Check if the hospital exists
  const hospital = await Hospital.findByPk(hospital_id);
  if (!hospital) throw new Error('Invalid hospital');

  // Check if the department already exists
  const existingDepartmentRole = await DepartmentRole.findOne({
    where: {
      hospital_id,
      unit_id,
      department_name,
      role_name,
    },
  });

  if (existingDepartmentRole) {
    throw new Error('DepartmentRole already exists');
  }

  // Create the department if it doesn't exist
  return await DepartmentRole.create( data );
};


const getDepartmentRole = async ({ hospital_id, unit_id }) => {
  const whereConditions = {};

  // Add conditions to the filter if parameters are provided
  if (hospital_id) {
    whereConditions.hospital_id = hospital_id;
  }
  if (unit_id) {
    whereConditions.unit_id = unit_id;
  }

  return await DepartmentRole.findAll({
    where: whereConditions, // Apply filters dynamically
    include: [
      { model: Hospital, as: 'hospital' },
      { model: HospitalLocation, as: 'hospitalLocation' },
      { model: Department, as: 'departments' },
      { model: Role, as: 'roles' },
    ],
  });
};


const updateDepartmentRole = async (id, data) => {
  const departmentRole = await DepartmentRole.findByPk(id);
  if (!departmentRole) throw new Error('DepartmentRole not found');

  const { hospital_id, unit_id, department_id, department_name, role_id, role_name, description, is_active } = data;
  return await departmentRole.update(data);
};

const deleteDepartmentRole = async (id) => {
  const departmentRole = await DepartmentRole.findByPk(id);
  if (!departmentRole) throw new Error('DepartmentRole not found');
  return await departmentRole.destroy();
};




module.exports = { createDepartment, getDepartments, updateDepartment, deleteDepartment, createDepartmentRole, getDepartmentRole, updateDepartmentRole, deleteDepartmentRole };
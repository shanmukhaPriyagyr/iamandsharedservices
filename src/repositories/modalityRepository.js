const db = require('../models');
const { Op } = require('sequelize');
const Department = db.Department;
const Hospital = db.Hospital;
const HospitalLocation = db.HospitalLocation;
const SubDepartment = db.SubDepartment;
const Modality = db.Modality;
const ModalityServiceScheduling = db.ModalityServiceScheduling;



const ModaServMapping = db.ModaServMapping;
const createModality = async (data) => {
  const { hospital_id, unit_id, department_id, department_name, sub_department_id, sub_department_name, modality_name, description, last_service_date, next_service_date, is_active } = data;

  // Check if the hospital exists
  const hospital = await Hospital.findByPk(hospital_id);
  if (!hospital) throw new Error('Invalid hospital');

  // Check if the department already exists
  const existingModality = await Modality.findOne({
    where: {
      hospital_id,
      unit_id,
      department_id,
      sub_department_id,
      modality_name,
    },
  });

  if (existingModality) {
    throw new Error('Modality already exists');
  }

  // Create the department if it doesn't exist
  return await Modality.create(data);
};


const getModality = async (filters) => {
  const { hospital_id, unit_id, department_id, sub_department_id } = filters;
  const whereClause = {
    ...(hospital_id && { hospital_id: hospital_id }),
    ...(unit_id && { unit_id: unit_id }),
    ...(department_id && { department_id: department_id }),
    ...(sub_department_id && { sub_department_id: sub_department_id }),
};
  const modalities = await Modality.findAll({
    where: whereClause,
    include: [
      { model: Hospital, as: 'hospital' },
      { model: HospitalLocation, as: 'hospitalLocation' },
      { model: Department, as: 'departments' },
      { model: SubDepartment, as: 'subdepartment' },
    ],
    raw: true,
  });

  // Get the current date (without time for comparison)
  const currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);

  // Update status based on service dates
  const updatedModalities = modalities.map((modality) => {
    const lastServiceDate = new Date(modality.last_service_date);
    const nextServiceDate = new Date(modality.next_service_date);

    // Remove time from service dates
    lastServiceDate.setHours(0, 0, 0, 0);
    nextServiceDate.setHours(0, 0, 0, 0);

    
    
    if (currentDate === nextServiceDate) {
      modality.status = "Available";
    } else if (currentDate >= lastServiceDate && currentDate < nextServiceDate) {
      modality.status = "Not Available";
    } else {
      modality.status = "Available";
    }

    return modality;
  });

  return updatedModalities;
  // return await Modality.findAll({
  //   where: whereConditions, // Apply filters dynamically
  //   include: [
  //     { model: Hospital, as: 'hospital' },
  //     { model: HospitalLocation, as: 'hospitalLocation' },
  //     { model: Department, as: 'departments' },
  //     { model: SubDepartment, as: 'subdepartment' },
  //   ],
  // });
};


const updateModality = async (id, data) => {
  const modality = await Modality.findByPk(id);
  if (!modality) throw new Error('Modality not found');

  const { hospital_id, unit_id, department_id, sub_department_name, modality_name, last_service_date, next_service_date, description, is_active } = data;
  return await modality.update({ hospital_id, unit_id, department_id, sub_department_name, modality_name, last_service_date, next_service_date, description, is_active });
};

const deleteModality = async (id) => {
  const modality = await Modality.findByPk(id);
  if (!modality) throw new Error('Modality not found');
  return await modality.destroy();
};

// const findById = async (id) => {
//   return await Department.findByPk(id, {
//     include: [{ model: Hospital, as: 'hospital' }, { model: HospitalLocation, as: 'hospitalLocation' },]
//   });
// };


const createRadiologyModalityScheduling = async (data) => {
  try {
    // Check if a record with overlapping times exists
    const overlappingScheduling = await ModalityServiceScheduling.findOne({
      where: {
        week_day: data.week_day,
        modality_name: data.modality_name,
        sub_department_name: data.sub_department_name,
        [Op.or]: [
          // {
          //   from_time: { [Op.between]: [data.from_time, data.to_time] },
          // },
          // {
          //   to_time: { [Op.between]: [data.from_time, data.to_time] },
          // },
          {
            from_time: { [Op.lte]: data.from_time },
            to_time: { [Op.gte]: data.to_time },
          },
          {
            from_time: { [Op.gte]: data.from_time },
            to_time: { [Op.lte]: data.to_time },
          },
        ],
      },
    });

    if (overlappingScheduling) {
      return { exists: true, reason: 'Time overlap', record: overlappingScheduling };
    }

    // If no duplicate or overlap, create a new record
    const newScheduling = await ModalityServiceScheduling.create(data);
    return { exists: false, record: newScheduling };
  } catch (error) {
    console.error('Repository Error:', error.message);
    throw error;
  }
};
const fetchRadiologyModalitySchedulingByModality = async (filters) => {
  try {
    const { hospital_id, unit_id, department_id, sub_department_id, modality_id, week_day } = filters;

    const whereClause = {
      ...(hospital_id && { hospital_id }),
      ...(unit_id && { unit_id }),
      ...(department_id && { department_id }),
      ...(sub_department_id && { sub_department_id }),
      ...(modality_id && { modality_id }),
      ...(week_day && { week_day }),
    };

    const schedules = await ModalityServiceScheduling.findAll({
      where: whereClause,
      order: [['from_time', 'ASC']],
    });

    return schedules;
  } catch (error) {
    console.error('Repository Error:', error.message);
    throw error;
  }
};
const fetchRadiologyModalityScheduling = async (filters) => {
  try {
    const { hospital_id, unit_id } = filters;

    const whereClause = {
      ...(hospital_id && { hospital_id }),
      ...(unit_id && { unit_id }),
    };

    const schedules = await ModalityServiceScheduling.findAll({
      where: whereClause,
      order: [['from_time', 'ASC']],
    });
    return schedules;
  } catch (error) {
    console.error('Repository Error:', error.message);
    throw error;
  }
};
const createModaServMapping = async (modaServMappingData) => {
  try {
    const modalityServiceMapping = await ModaServMapping.create(modaServMappingData);
    return modalityServiceMapping;
  } catch (error) {
    console.error('Repository Error:', error.message);
    throw error;
  }
};



const fetchModaServMapping = async (filters) => {
  try {
    const { hospital_id, unit_id } = filters;

    const whereClause = {
      ...(hospital_id && { hospital_id }),
      ...(unit_id && { unit_id }),
    };

    const modalityServiceMapping = await ModaServMapping.findAll({
      where: whereClause,
    });
    return modalityServiceMapping;
  } catch (error) {
    console.error('Repository Error:', error.message);
    throw error;
  }
};

module.exports = { createModality, getModality, updateModality, deleteModality, createRadiologyModalityScheduling, fetchRadiologyModalitySchedulingByModality, fetchRadiologyModalityScheduling, createModaServMapping, fetchModaServMapping };
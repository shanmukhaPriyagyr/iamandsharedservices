const db = require('../models'); 
const staffDesignation  = db.StaffDesignation;
const Hospital  = db.Hospital;
const HospitalLocation  = db.HospitalLocation;
const createStaffDesignation = async (staffData) => {
  try {
    const { hospital_id, unit_id, designation, is_active } = staffData;

    // Ensure that all required fields are provided
    if (!hospital_id || !unit_id || !designation || is_active === undefined) {
      throw new Error('Missing required fields: hospital_id, unit_id, designation, or is_active');
    }

    // Check if the designation already exists for the given hospital_id and unit_id
    const existingDesignation = await staffDesignation.findOne({
      where: { hospital_id, unit_id, designation }
    });

    if (existingDesignation) {
      throw new Error('Designation already exists for this hospital and unit');
    }

    // Create the new designation in the database
    const newDesignation = await staffDesignation.create({
      hospital_id,
      unit_id,
      designation,
      is_active
    });

    return newDesignation;
  } catch (error) {
    console.error('Error creating staff designation in repository:', error.message);
    throw error; // Rethrow error to be handled by the service or controller
  }
};



const fetchStaffDesignation = async (hospital_id, unit_id) => {
  try {
    const staffData = await staffDesignation.findAll({
      where: {
        hospital_id,  // Filter by hospital_id
        unit_id,      // Filter by unit_id
      },
      include: [
        { model: Hospital, as: 'hospital' },  // Include related Hospital model
        { model: HospitalLocation, as: 'hospitalLocation' }  // Include related HospitalLocation model
      ],
    });

    return staffData;
  } catch (error) {
    console.error('Error fetching staff data:', error.message);
    throw error;
  }
};

const getStaffDesignation = async (id) => {
  return await staffDesignation.findByPk(id);
};
  
const updateStaffDesignation = async (id, data) => {
  const StaffDesignation = await staffDesignation.findByPk(id);
  if (!StaffDesignation) throw new Error('StaffDesignation not found');
  return await StaffDesignation.update(data);
};

const deleteStaffDesignation = async (id) => {
  const StaffDesignation = await staffDesignation.findByPk(id);
  if (!StaffDesignation) throw new Error('StaffDesignation not found');
  return await StaffDesignation.destroy();
};


module.exports = { createStaffDesignation, fetchStaffDesignation, getStaffDesignation, updateStaffDesignation,
  deleteStaffDesignation, };
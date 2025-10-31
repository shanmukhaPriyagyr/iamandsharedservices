const staffDesignationRepository = require('../repositories/staffDesignationRepository');

const createStaffDesignation = async (staffData) => {
  return await staffDesignationRepository.createStaffDesignation(staffData);
};


const fetchStaffDesignation = async (hospital_id, unit_id) => {
  return await staffDesignationRepository.fetchStaffDesignation(hospital_id, unit_id);
};

const getStaffDesignation = async (id) => {
  return await staffDesignationRepository.getStaffDesignation(id);
};



const updateStaffDesignation = async (id, data) => {
  return await staffDesignationRepository.updateStaffDesignation(id, data);
};

const deleteStaffDesignation = async (id) => {
  return await staffDesignationRepository.deleteStaffDesignation(id);
};

module.exports = { createStaffDesignation, fetchStaffDesignation, getStaffDesignation, updateStaffDesignation, deleteStaffDesignation };






const specializationRepository = require('../repositories/specializationRepository');

const createSpecialization = async (specializationData) => {
    return await specializationRepository.createSpecialization(specializationData);
  };
  
  const fetchSpecialization = async (hospital_id, unit_id) => {
    return await specializationRepository.fetchSpecialization(hospital_id, unit_id);
  };
  
  const getSpecializationById = async (id) => {
    return await specializationRepository.getSpecializationById(id);
  };
  
  const updateSpecialization = async (id, data) => {
    return await specializationRepository.updateSpecialization(id, data);
  };
  
  const deleteSpecialization = async (id) => {
    return await specializationRepository.deleteSpecialization(id);
  };

module.exports = { createSpecialization, fetchSpecialization,   getSpecializationById,
  updateSpecialization,
  deleteSpecialization };
const hospitalRepository = require('../repositories/hospitalRepository');

const createHospital = async (data) => {
  return await hospitalRepository.createHospital(data);
};

const getHospitals = async () => {
  return await hospitalRepository.getHospitals();
};

const updateHospital = async (id, data) => {
  return await hospitalRepository.updateHospital(id, data);
};

const deleteHospital = async (id) => {
  return await hospitalRepository.deleteHospital(id);
};

const getHospitalById = async (id) => {
    return await hospitalRepository.findById(id);
};

module.exports = { createHospital, getHospitals, updateHospital, deleteHospital, getHospitalById };

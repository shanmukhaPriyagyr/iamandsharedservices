const hospitalLocationRepository = require('../repositories/hospitalLocationRepository');

const createHospitalLocation = async (data) => {
  return await hospitalLocationRepository.createHospitalLocation(data);
};

const getHospitalLocations = async () => {
  return await hospitalLocationRepository.getHospitalLocations();
};

const getHospitalLocationById = async (id) => {
  return await hospitalLocationRepository.getHospitalLocationById(id);
};

const updateHospitalLocation = async (id, data) => {
  return await hospitalLocationRepository.updateHospitalLocation(id, data);
};

const deleteHospitalLocation = async (id) => {
  return await hospitalLocationRepository.deleteHospitalLocation(id);
};

module.exports = {
  createHospitalLocation,
  getHospitalLocations,
  getHospitalLocationById,
  updateHospitalLocation,
  deleteHospitalLocation,
};
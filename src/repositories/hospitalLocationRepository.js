const db = require('../models');
const HospitalLocation = db.HospitalLocation;

const createHospitalLocation = async (data) => {
  return await HospitalLocation.create(data);
};

const getHospitalLocations = async () => {
  return await HospitalLocation.findAll();
};

const getHospitalLocationById = async (id) => {
  return await HospitalLocation.findByPk(id);
};

const updateHospitalLocation = async (id, data) => {
  const hospitalLocation = await HospitalLocation.findByPk(id);
  if (!hospitalLocation) throw new Error('HospitalLocation not found');
  return await hospitalLocation.update(data);
};

const deleteHospitalLocation = async (id) => {
  const hospitalLocation = await HospitalLocation.findByPk(id);
  if (!hospitalLocation) throw new Error('HospitalLocation not found');
  return await hospitalLocation.destroy();
};

module.exports = {
  createHospitalLocation,
  getHospitalLocations,
  getHospitalLocationById,
  updateHospitalLocation,
  deleteHospitalLocation,
};
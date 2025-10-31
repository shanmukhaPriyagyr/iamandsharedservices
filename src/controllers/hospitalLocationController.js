const hospitalLocationService = require('../services/hospitalLocationService');

const createHospitalLocation = async (req, res, next) => {
  try {
    const hospitalLocation = await hospitalLocationService.createHospitalLocation(req.body);
    res.status(201).json(hospitalLocation);
  } catch (error) {
    next(error);
  }
};

const getHospitalLocations = async (req, res, next) => {
  try {
    const hospitalLocations = await hospitalLocationService.getHospitalLocations();
    res.json(hospitalLocations);
  } catch (error) {
    next(error);
  }
};

const getHospitalLocationById = async (req, res, next) => {
  try {
    const hospitalLocation = await hospitalLocationService.getHospitalLocationById(req.params.id);
    if (!hospitalLocation) return res.status(404).json({ message: 'HospitalLocation not found' });
    res.json(hospitalLocation);
  } catch (error) {
    next(error);
  }
};

const updateHospitalLocation = async (req, res, next) => {
  try {
    const updatedHospitalLocation = await hospitalLocationService.updateHospitalLocation(req.params.id, req.body);
    res.json(updatedHospitalLocation);
  } catch (error) {
    next(error);
  }
};

const deleteHospitalLocation = async (req, res, next) => {
  try {
    await hospitalLocationService.deleteHospitalLocation(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createHospitalLocation,
  getHospitalLocations,
  getHospitalLocationById,
  updateHospitalLocation,
  deleteHospitalLocation,
};
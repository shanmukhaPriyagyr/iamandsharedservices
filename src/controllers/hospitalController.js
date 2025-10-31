const hospitalService = require('../services/hospitalService');

const createHospital = async (req, res, next) => {
  try {
    const hospital = await hospitalService.createHospital(req.body);
    res.status(201).json(hospital);
  } catch (error) {
    next(error);
  }
};

const getHospitals = async (req, res, next) => {
  try {
    const hospitals = await hospitalService.getHospitals();
    res.json(hospitals);
  } catch (error) {
    next(error);
  }
};

const updateHospital = async (req, res, next) => {
  try {
    const hospital = await hospitalService.updateHospital(req.params.id, req.body);
    res.json(hospital);
  } catch (error) {
    next(error);
  }
};

const deleteHospital = async (req, res, next) => {
  try {
    await hospitalService.deleteHospital(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

const getHospitalById = async (req, res, next) => {
    try {
      const hospital = await hospitalService.getHospitalById(req.params.id);
      if (!hospital) {
        return res.status(404).json({ message: 'Hospital not found' });
      }
      res.status(200).json(hospital);
    } catch (error) {
      next(error);
    }
};

module.exports = { createHospital, getHospitals, updateHospital, deleteHospital, getHospitalById };

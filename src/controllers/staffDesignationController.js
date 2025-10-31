const staffDesignationService = require('../services/staffDesignationService');

const createStaffDesignation = async (req, res, next) => {
  try {
    const { hospital_id, unit_id, designation, is_active } = req.body;

    // Ensure all required fields are provided
    if (!hospital_id || !unit_id || !designation || is_active === undefined) {
      return res.status(400).json({
        message: 'Bad Request: hospital_id, unit_id, designation, and is_active are required.',
      });
    }

    // Call the service to create the staff designation entry
    const newDesignation = await staffDesignationService.createStaffDesignation(req.body);

    res.status(201).json(newDesignation);
  } catch (error) {
    next(error);
  }
};

  

const fetchStaffDesignation = async (req, res, next) => {
  try {
    const { hospital_id, unit_id } = req.query;

    // Validate that both hospital_id and unit_id are provided
    if (!hospital_id || !unit_id) {
      return res.status(400).json({
        message: 'Bad Request: hospital_id and unit_id are required.',
      });
    }

    const staffData = await staffDesignationService.fetchStaffDesignation(hospital_id, unit_id);

    if (staffData && staffData.length > 0) {
      res.json(staffData);
    } else {
      res.status(404).json({ message: 'No staff designations found' });
    }
  } catch (error) {
    next(error);
  }
};

const getStaffDesignation = async (req, res, next) => {
  try {
    const staffDesignation = await staffDesignationService.getStaffDesignation(req.params.id);
    if (!staffDesignation) return res.status(404).json({ message: 'staffDesignation not found' });
    res.json(staffDesignation);
  } catch (error) {
    next(error);
  }
};

const updateStaffDesignation = async (req, res, next) => {
  try {
    const updatedStaffDesignation = await staffDesignationService.updateStaffDesignation(req.params.id, req.body);
    res.json(updatedStaffDesignation);
  } catch (error) {
    next(error);
  }
};

const deleteStaffDesignation = async (req, res, next) => {
  try {
    await staffDesignationService.deleteStaffDesignation(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

module.exports = { createStaffDesignation, fetchStaffDesignation, getStaffDesignation, updateStaffDesignation,
  deleteStaffDesignation, };
const infectionService = require('../services/infectionService');

const createPatientInfection = async (req, res) => {
    try {
      const patientinfectionData = req.body;
      const patientinfection = await infectionService.createPatientInfection(patientinfectionData);
      res.status(201).json({
        message: 'Patient infection created successfully',
        data: patientinfection,
      });
    } catch (error) {
      if (error.message.includes('already exists')) {
        return res.status(409).json({
          message: error.message,
        });
      }
      res.status(500).json({
        message: 'Error creating Patient infection',
        error: error.message,
      });
    }
  };
  const fetchPatientInfection = async (req, res, next) => {
    try {
      const { hospital_id, unit_id, patient_id, case_id } = req.query;
      const patientinfection = await infectionService.fetchPatientInfection(hospital_id, unit_id, patient_id, case_id);
    //   if (patientinfection) {
        res.json(patientinfection);
    //   }
    } catch (error) {
      next(error);
    }
  };

const createStaffInfection = async (req, res) => {
    try {
      const staffinfectionData = req.body;
      const staffinfection = await infectionService.createStaffInfection(staffinfectionData);
      res.status(201).json({
        message: 'Staff infection created successfully',
        data: staffinfection,
      });
    } catch (error) {
      if (error.message.includes('already exists')) {
        return res.status(409).json({
          message: error.message,
        });
      }
      res.status(500).json({
        message: 'Error creating Staff infection',
        error: error.message,
      });
    }
  };
  const fetchStaffInfection = async (req, res, next) => {
    try {
      const { hospital_id, unit_id, staff_id } = req.query;
      const staffinfection = await infectionService.fetchStaffInfection(hospital_id, unit_id, staff_id);
    //   if (patientinfection) {
        res.json(staffinfection);
    //   }
    } catch (error) {
      next(error);
    }
  };














const updateStaffInfection = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updated = await infectionService.updateStaffInfection(id, updateData);

    if (!updated) {
      return res.status(404).json({ message: "Staff infection record not found" });
    }

    res.json({ message: "Staff infection record updated successfully", data: updated });
  } catch (error) {
    console.error("Error in controller:", error.message);
    next(error);
  }
};






const updatePatientInfection = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updated = await infectionService.updatePatientInfection(id, updateData);

    if (!updated) {
      return res.status(404).json({ message: "Patient infection record not found" });
    }

    res.json({ message: "Patient infection record updated successfully", data: updated });
  } catch (error) {
    console.error("Error in controller:", error.message);
    next(error);
  }
};
module.exports = { createPatientInfection, fetchPatientInfection, createStaffInfection, fetchStaffInfection, updateStaffInfection, updatePatientInfection }
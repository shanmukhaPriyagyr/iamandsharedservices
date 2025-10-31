const infectionRepository = require('../repositories/infectionRepository');

const createPatientInfection = async (data) => {
    try {
      const patientinfection = await infectionRepository.createPatientInfection(data);
      return patientinfection;
    } catch (error) {
      throw new Error(`Service Error: ${error.message}`);
    }
  };

  const fetchPatientInfection = async (hospital_id, unit_id, patient_id, case_id) => {
    try {
      const patientinfection = await infectionRepository.fetchPatientInfection(hospital_id, unit_id, patient_id, case_id);
      return patientinfection;
    } catch (error) {
      console.error('Error in service layer:', error.message);
      throw error;
    }
  }; 


  const createStaffInfection = async (data) => {
    try {
      const staffinfection = await infectionRepository.createStaffInfection(data);
      return staffinfection;
    } catch (error) {
      throw new Error(`Service Error: ${error.message}`);
    }
  };

  const fetchStaffInfection = async (hospital_id, unit_id, staff_id) => {
    try {
      const staffinfection = await infectionRepository.fetchStaffInfection(hospital_id, unit_id, staff_id);
      return staffinfection;
    } catch (error) {
      console.error('Error in service layer:', error.message);
      throw error;
    }
  }; 



const updateStaffInfection = async (id, updateData) => {
  try {
    const updatedRecord = await infectionRepository.updateStaffInfection(id, updateData);
    return updatedRecord;
  } catch (error) {
    console.error("Service Error:", error.message);
    throw new Error("Service Error: " + error.message);
  }
};





const updatePatientInfection = async (id, updateData) => {
  try {
    const updatedRecord = await infectionRepository.updatePatientInfection(id, updateData);
    return updatedRecord;
  } catch (error) {
    console.error("Service Error:", error.message);
    throw new Error("Service Error: " + error.message);
  }
};





















module.exports = { createPatientInfection,  fetchPatientInfection, createStaffInfection, fetchStaffInfection, updateStaffInfection, updatePatientInfection }
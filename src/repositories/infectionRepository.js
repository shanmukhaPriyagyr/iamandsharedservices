const db = require('../models');
const Hospital = db.Hospital;
const HospitalLocation = db.HospitalLocation;
const PatientInfectionList = db.PatientInfectionList;
const StaffInfectionList = db.StaffInfectionList;

const Staff = db.Staff;
const createPatientInfection = async (data) => {
    try {

        const result = await PatientInfectionList.create(data);
        return result;
    } catch (error) {
        throw new Error(`Repository Error: ${error.message}`);
    }
};



const fetchPatientInfection = async (hospital_id, unit_id, patient_id, case_id) => {
    try {

        const whereClause = {
            ...(hospital_id && { hospital_id: hospital_id }),
            ...(unit_id && { unit_id: unit_id }),
            ...(patient_id && { patient_id: patient_id }),
            ...(case_id && { case_id: case_id }),
        }
        const patientinfection = await PatientInfectionList.findAll({
            where: whereClause,

            include: [
                { model: Hospital, as: 'hospital'},
                { model: HospitalLocation, as: 'hospitalLocation'},
            ],
            order: [['createdAt', 'DESC']]
        }

        );


        return patientinfection;
    } catch (error) {
        console.error('Error in fetching patient infection:', error.message);
        throw error;
    }
};


const createStaffInfection = async (data) => {
    try {

        const result = await StaffInfectionList.create(data);
        return result;
    } catch (error) {
        throw new Error(`Repository Error: ${error.message}`);
    }
};
const fetchStaffInfection = async (hospital_id, unit_id, staff_id) => {
    try {

        const whereClause = {
            ...(hospital_id && { hospital_id: hospital_id }),
            ...(unit_id && { unit_id: unit_id }),
            ...(staff_id && { staff_id: staff_id }),
        }
        const staffinfection = await StaffInfectionList.findAll({
            where: whereClause,
            include: [
                { model: Hospital, as: 'hospital'},
                { model: HospitalLocation, as: 'hospitalLocation'},
                { model: Staff, as: 'staff'}
            ],
            order: [['createdAt', 'DESC']]
        }

        );


        return staffinfection;
    } catch (error) {
        console.error('Error in fetching staff infection:', error.message);
        throw error;
    }
};




const updateStaffInfection = async (id, updateData) => {
  try {
    const [updatedCount] = await StaffInfectionList.update(updateData, {
      where: { id }
    });

    if (updatedCount === 0) {
      return null; // not found
    }

    // return updated record
    const updatedRecord = await StaffInfectionList.findByPk(id);
    return updatedRecord;
  } catch (error) {
    console.error("Repository Error:", error.message);
    throw new Error("Repository Error: " + error.message);
  }
};





const updatePatientInfection = async (id, updateData) => {
  try {
    const [updatedCount] = await PatientInfectionList.update(updateData, {
      where: { id }
    });

    if (updatedCount === 0) {
      return null; // not found
    }

    // return updated record
    const updatedRecord = await PatientInfectionList.findByPk(id);
    return updatedRecord;
  } catch (error) {
    console.error("Repository Error:", error.message);
    throw new Error("Repository Error: " + error.message);
  }
};




module.exports = { createPatientInfection, fetchPatientInfection, createStaffInfection, fetchStaffInfection, updateStaffInfection, updatePatientInfection }
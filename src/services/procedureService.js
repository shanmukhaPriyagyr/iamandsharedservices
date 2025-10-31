const procedureRepository = require('../repositories/procedureRepository'); // Adjust the path

const fetchProcedureDepartment = async () => {
  try {
    return await procedureRepository.fetchProcedureDepartment();
  } catch (error) {
    console.error('Error in service layer:', error.message);
    throw error;
  }
};

const fetchProcedureName = async (procedure_department) => {
  try {
    return await procedureRepository.fetchProcedureName(procedure_department);
  } catch (error) {
    console.error('Error in service layer:', error.message);
    throw error;
  }
};



const fetchInvestigationDepartment = async () => {
  try {
    return await procedureRepository.fetchInvestigationDepartment();
  } catch (error) {
    console.error('Error in service layer:', error.message);
    throw error;
  }
};



const fetchInvestigationName = async (investigation_department) => {
  try {
    return await procedureRepository.fetchInvestigationName(investigation_department);
  } catch (error) {
    console.error('Error in service layer:', error.message);
    throw error;
  }
};


module.exports = { fetchProcedureName, fetchProcedureDepartment, fetchInvestigationDepartment, fetchInvestigationName };
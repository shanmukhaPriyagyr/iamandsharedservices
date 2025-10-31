const db = require('../models'); 
const ProcedureDepartmentList  = db.ProcedureDepartmentList;
const ProcedureNameList  = db.ProcedureNameList;
const InvestigationDepartmentList  = db.InvestigationDepartmentList;
const InvestigationNameList  = db.InvestigationNameList;
const fetchProcedureDepartment = async () => {
  try {
    const department = await ProcedureDepartmentList.findAll();

    if (!department) {
      throw new Error('Department not found');
    }
    return department;
  } catch (error) {
    console.error('Error in repository layer:', error.message);
    throw error;
  }
};

const fetchProcedureName = async (procedure_department) => {
    try {
      // First, find the department using the procedure_department name
      const department = await ProcedureDepartmentList.findOne({
        where: { procedure_department: procedure_department },
        attributes: ['id'], // Only fetch the ID of the department
      });
  
      if (!department) {
        throw new Error('Department not found');
      }
  
      // Now, find the procedures related to the department using departmentId
      const procedures = await ProcedureNameList.findAll({
        where: { departmentId: department.id },
        attributes: ['id', 'procedure_name', 'departmentId'], // Fetch only procedure names
      });
  
      return procedures;
    } catch (error) {
      console.error('Error in repository layer:', error.message);
      throw error;
    }
  };
  

  const fetchInvestigationDepartment = async () => {
    try {
      // First, find the department using the procedure_department name
      const investigation = await InvestigationDepartmentList.findAll();
  
      if (!investigation) {
        throw new Error('Investigation not found');
      }
      return investigation;
    } catch (error) {
      console.error('Error in repository layer:', error.message);
      throw error;
    }
  };
  const fetchInvestigationName = async (investigation_department) => {
    try {
      // First, find the department using the procedure_department name
      const department = await InvestigationDepartmentList.findOne({
        where: { investigation_department: investigation_department },
        attributes: ['id'], // Only fetch the ID of the department
      });
  
      if (!department) {
        throw new Error('Investigation not found');
      }
  
      // Now, find the procedures related to the department using departmentId
      const investigationName = await InvestigationNameList.findAll({
        where: { investigationId: department.id },
        attributes: ['id', 'investigation_name', 'investigationId'], // Fetch only procedure names
      });
  
      return investigationName;
    } catch (error) {
      console.error('Error in repository layer:', error.message);
      throw error;
    }
  };
module.exports = { fetchProcedureName, fetchProcedureDepartment, fetchInvestigationDepartment, fetchInvestigationName };
const procedureService = require('../services/procedureService'); // Adjust the path

const fetchProcedureDepartment = async (req, res, next) => {
  try {
    const procedures = await procedureService.fetchProcedureDepartment();
    if (procedures.length > 0) {
      res.json(procedures);
    } else {
      res.status(404).json({ message: 'No procedures found.' });
    }
  } catch (error) {
    next(error);
  }
};


const fetchProcedureName = async (req, res, next) => {
  try {
    const { procedure_department } = req.query;

    if (!procedure_department) {
      return res
        .status(400)
        .json({ message: 'Bad Request: procedure_department is required.' });
    }

    const procedures = await procedureService.fetchProcedureName(procedure_department);
    if (procedures.length > 0) {
      res.json(procedures);
    } else {
      res.status(404).json({ message: 'No procedures found for the given department.' });
    }
  } catch (error) {
    next(error);
  }
};

const fetchInvestigationDepartment = async (req, res, next) => {
  try {
    const investigation = await procedureService.fetchInvestigationDepartment();
    if (investigation.length > 0) {
      res.json(investigation);
    } else {
      res.status(404).json({ message: 'No investigation found.' });
    }
  } catch (error) {
    next(error);
  }
};
const fetchInvestigationName = async (req, res, next) => {
  try {
    const { investigation_department } = req.query;

    if (!investigation_department) {
      return res
        .status(400)
        .json({ message: 'Bad Request: investigation_department is required.' });
    }

    const investigation = await procedureService.fetchInvestigationName(investigation_department);
    if (investigation.length > 0) {
      res.json(investigation);
    } else {
      res.status(404).json({ message: 'No investigation found for the given department.' });
    }
  } catch (error) {
    next(error);
  }
};
module.exports = { fetchProcedureName, fetchProcedureDepartment, fetchInvestigationDepartment, fetchInvestigationName };
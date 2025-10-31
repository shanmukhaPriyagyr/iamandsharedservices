const laboratoryService = require('../services/laboratoryService');

const createLaboratoryInvestigation = async (req, res, next) => {
  try {
    const investigationName = await laboratoryService.createLaboratoryInvestigation(req.body);
    res.status(201).json(investigationName);
  } catch (error) {
    next(error);
  }
};

const getLaboratoryInvestigation = async (req, res, next) => {
  try {
    const { hospital_id, unit_id, department_id, sub_department_id } = req.query;
    if (!hospital_id || !unit_id || !department_id || !sub_department_id) {
      return res.status(400).json({ message: 'Bad Request: hospital_id and unit_id are required.' });
    }





    const investigationName = await laboratoryService.getLaboratoryInvestigation({ hospital_id, unit_id, department_id, sub_department_id });
    if (investigationName && investigationName.length > 0) {
      res.json(investigationName);
    } else {
      res.status(404).json({ message: 'No investigationName found for the given hospital_id and unit_id' });
    }
  } catch (error) {
    next(error);
  }
};


const updateLaboratoryInvestigation = async (req, res, next) => {
  try {
    const investigationName = await laboratoryService.updateLaboratoryInvestigation(req.params.id, req.body);
    res.json(investigationName);
  } catch (error) {
    next(error);
  }
};

const deleteLaboratoryInvestigation = async (req, res, next) => {
  try {
    await laboratoryService.deleteLaboratoryInvestigation(req.params.id);
    res.status(201).json({ message: 'Laboratory investigation deleted successfully' });
  } catch (error) {
    next(error);
  }
};

const createLaboratoryTest = async (req, res, next) => {
    try {
      const investigationTest = await laboratoryService.createLaboratoryTest(req.body);
      res.status(201).json(investigationTest);
    } catch (error) {
      next(error);
    }
  };
  




  const createServiceProvider = async (req, res, next) => {
    try {
        const serviceproviderData = { ...req.body };
        const serviceprovider = await assetService.createServiceProvider(serviceproviderData);
        res.status(201).json(serviceprovider);
    } catch (error) {
        next(error);
    }
};
  const getLaboratoryTest = async (req, res, next) => {
    try {
      const { hospital_id, unit_id, department_id, sub_department_id, investigation_id } = req.query;
      // const { hospital_id, unit_id, department_id, sub_department_id, investigation_id } = req.query;
      // if (!hospital_id || !unit_id || !department_id || !sub_department_id || !investigation_id) {
      //   return res.status(400).json({ message: 'Bad Request: hospital_id and unit_id are required.' });
      // }
  
  
  
  
  
      const investigationTest = await laboratoryService.getLaboratoryTest({ hospital_id, unit_id, department_id, sub_department_id, investigation_id });
      if (investigationTest && investigationTest.length > 0) {
        res.json(investigationTest);
      } else {
        res.status(404).json({ message: 'No investigationTest found for the given hospital_id and unit_id' });
      }
    } catch (error) {
      next(error);
    }
  };
  
  
  const updateLaboratoryTest = async (req, res, next) => {
    try {
      const investigationTest = await laboratoryService.updateLaboratoryTest(req.params.id, req.body);
      res.json(investigationTest);
    } catch (error) {
      next(error);
    }
  };
  
  const deleteLaboratoryTest = async (req, res, next) => {
    try {
      await laboratoryService.deleteLaboratoryTest(req.params.id);
      res.status(201).json({ message : "Laboratory test deleted successfully"});
    } catch (error) {
      next(error);
    }
  };

  const createLaboratoryTestParameter = async (req, res, next) => {
    try {
      const investigationTestParameter = await laboratoryService.createLaboratoryTestParameter(req.body);
      res.status(201).json(investigationTestParameter);
    } catch (error) {
      next(error);
    }
  };
  
  const getLaboratoryTestParameter = async (req, res, next) => {
    try {
      const { hospital_id, unit_id, department_id, sub_department_id, investigation_id, test_id } = req.query;
      // if (!hospital_id || !unit_id || !department_id || !sub_department_id || !investigation_id ||!test_id) {
      //   return res.status(400).json({ message: 'Bad Request: hospital_id and unit_id are required.' });
      // }
  
  
  
  
  
      const investigationTestParameter = await laboratoryService.getLaboratoryTestParameter({ hospital_id, unit_id, department_id, sub_department_id, investigation_id, test_id });
      if (investigationTestParameter && investigationTestParameter.length > 0) {
        res.json(investigationTestParameter);
      } else {
        res.status(404).json({ message: 'No investigationTestParameter found for the given hospital_id and unit_id' });
      }
    } catch (error) {
      next(error);
    }
  };
  
  
  const updateLaboratoryTestParameter = async (req, res, next) => {
    try {
      const investigationTestParameter = await laboratoryService.updateLaboratoryTestParameter(req.params.id, req.body);
      res.json(investigationTestParameter);
    } catch (error) {
      next(error);
    }
  };
  
  const deleteLaboratoryTestParameter = async (req, res, next) => {
    try {
      await laboratoryService.deleteLaboratoryTestParameter(req.params.id);
      res.status(201).json({ message : "Laboratory Test Parameter deleted successfully"});
    } catch (error) {
      next(error);
    }
  };

  const getLaboratoryTestList = async (req, res, next) => {
    try {
      const { hospital_id, unit_id } = req.query;
      if (!hospital_id || !unit_id) {
        return res.status(400).json({ message: 'Bad Request: hospital_id and unit_id are required.' });
      }
  
  
  
  
  
      const investigationTest = await laboratoryService.getLaboratoryTestList({ hospital_id, unit_id });
      if (investigationTest && investigationTest.length > 0) {
        res.json(investigationTest);
      } else {
        res.status(404).json({ message: 'No investigationTest found for the given hospital_id and unit_id' });
      }
    } catch (error) {
      next(error);
    }
  };





module.exports = { createLaboratoryInvestigation, getLaboratoryInvestigation, updateLaboratoryInvestigation, deleteLaboratoryInvestigation, createLaboratoryTest, getLaboratoryTest, updateLaboratoryTest, deleteLaboratoryTest, createLaboratoryTestParameter, getLaboratoryTestParameter, updateLaboratoryTestParameter, deleteLaboratoryTestParameter, getLaboratoryTestList };
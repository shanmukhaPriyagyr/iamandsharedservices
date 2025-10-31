const radiologyServiceService = require('../services/radiologyServiceService');

const createRadiologyService = async (req, res, next) => {
  try {
    const radiologyService = await radiologyServiceService.createRadiologyService(req.body);
    res.status(201).json(radiologyService);
  } catch (error) {
    next(error);
  }
};

const getRadiologyService = async (req, res, next) => {
  try {
    const { hospital_id, unit_id, department_id, sub_department_id } = req.query; // Extract query parameters
    // if (!hospital_id || !unit_id || !department_id || !sub_department_id) {
    //   return res.status(400).json({ message: 'Bad Request: hospital_id and unit_id are required.' });
    // }





    const radiologyService = await radiologyServiceService.getRadiologyService({ hospital_id, unit_id, department_id, sub_department_id });
    if (radiologyService && radiologyService.length > 0) {
      res.json(radiologyService);
    } else {
      res.status(404).json({ message: 'No radiologyService found for the given hospital_id and unit_id' });
    }
  } catch (error) {
    next(error);
  }
};


const updateRadiologyService = async (req, res, next) => {
  try {
    const radiologyService = await radiologyServiceService.updateRadiologyService(req.params.id, req.body);
    res.json(radiologyService);
  } catch (error) {
    next(error);
  }
};

const deleteRadiologyService = async (req, res, next) => {
  try {
    await radiologyServiceService.deleteRadiologyService(req.params.id);
    res.status(201).json({ message : "Radiology Service deleted successfully"});
  } catch (error) {
    next(error);
  }
};

// const getDepartmentById = async (req, res, next) => {
//     try {
//       const department = await departmentService.getDepartmentById(req.params.id);
//       if (!department) {
//         return res.status(404).json({ message: 'Department not found' });
//       }
//       res.status(200).json(department);
//     } catch (error) {
//       next(error);
//     }
// };


const createRadiologyServiceScheduling = async (req, res, next) => {
    try {
      const result = await radiologyServiceService.createRadiologyServiceScheduling(req.body);
  
      if (result.message === 'Time overlap with existing schedule') {
        return res.status(409).json(result); // 409 Conflict
      }
  
      if (result.message === 'Radiology Service Scheduling already exists') {
        return res.status(409).json(result); // 409 Conflict
      }
  
      res.status(201).json(result); // 201 Created
    } catch (error) {
      console.error('Controller Error:', error.message);
      res.status(500).json({ message: 'Internal Server Error', error: error.message });
    }
  };
  const fetchRadiologyServiceSchedulingByService = async (req, res, next) => {
    try {
      const { hospital_id, unit_id, department_id, sub_department_id, service_id, week_day } = req.query;
  
      // If `week_day` is not provided, default to the current day
      const dayOfWeek = week_day || new Date().toLocaleString('en-US', { weekday: 'long' });
  
      const filters = { hospital_id, unit_id, department_id, sub_department_id, service_id, week_day: dayOfWeek };
      const schedules = await radiologyServiceService.fetchRadiologyServiceSchedulingByService(filters);
  
      if (schedules.length === 0) {
        return res.status(404).json({ message: 'No radiology service scheduling found for the provided filters.' });
      }
  
      res.status(200).json({ message: 'Radiology service scheduling fetched successfully', data: schedules });
    } catch (error) {
      console.error('Controller Error:', error.message);
      res.status(500).json({ message: 'Internal Server Error', error: error.message });
    }
  };
  const fetchRadiologyServiceScheduling = async (req, res, next) => {
    try {
      const { hospital_id, unit_id } = req.query;
  
      if (!hospital_id || !unit_id) {
        return res.status(400).json({ message: 'Bad Request: hospital_id and unit_id are required.' });
      }
  
      const filters = { hospital_id, unit_id };
      const schedules = await radiologyServiceService.fetchRadiologyServiceScheduling(filters);
  
      if (schedules.length === 0) {
        return res.status(404).json({ message: 'No radiology service scheduling found for the provided hospital_id and unit_id.' });
      }
  
      res.status(200).json({ message: 'Radiology service scheduling fetched successfully', data: schedules });
    } catch (error) {
      console.error('Controller Error:', error.message);
      res.status(500).json({ message: 'Internal Server Error', error: error.message });
    }
  };
  const createRadiologyResultTemplate = async (req, res, next) => {
    try {
      const radiologyResultTemplate = await radiologyServiceService.createRadiologyResultTemplate(req.body);
      res.status(201).json(radiologyResultTemplate);
    } catch (error) {
      next(error);
    }
  };
  
  const getRadiologyResultTemplate = async (req, res, next) => {
    try {
      const { hospital_id, unit_id, department_id, sub_department_id, service_id } = req.query; // Extract query parameters
      // if (!hospital_id || !unit_id || !department_id || !sub_department_id ||!service_id) {
      //   return res.status(400).json({ message: 'Bad Request: hospital_id and unit_id are required.' });
      // }
  
  
  
  
  
      const radiologyResultTemplate = await radiologyServiceService.getRadiologyResultTemplate({ hospital_id, unit_id, department_id, sub_department_id, service_id });
      if (radiologyResultTemplate && radiologyResultTemplate.length > 0) {
        res.json(radiologyResultTemplate);
      } else {
        res.status(404).json({ message: 'No radiologyResultTemplate found for the given hospital_id and unit_id' });
      }
    } catch (error) {
      next(error);
    }
  };



  const updateRadiologyResultTemplate = async (req, res, next) => {
    try {
      const radiologyresulttemplate = await radiologyServiceService.updateRadiologyResultTemplate(req.params.id, req.body);
      res.json(radiologyresulttemplate);
    } catch (error) {
      next(error);
    }
  };
  const deleteRadiologyResultTemplate = async (req, res, next) => {
    try {
      await radiologyServiceService.deleteRadiologyResultTemplate(req.params.id);
      res.status(201).json({ message : "Radiology Result Template deleted successfully"});
    } catch (error) {
      next(error);
    }
  };
  const getRadiologyServiceList = async (req, res, next) => {
    try {
      const { hospital_id, unit_id } = req.query; // Extract query parameters
      if (!hospital_id || !unit_id ) {
        return res.status(400).json({ message: 'Bad Request: hospital_id and unit_id are required.' });
      }
  
  
  
  
  
      const radiologyService = await radiologyServiceService.getRadiologyServiceList({ hospital_id, unit_id });
      if (radiologyService && radiologyService.length > 0) {
        res.json(radiologyService);
      } else {
        res.status(404).json({ message: 'No radiologyService found for the given hospital_id and unit_id' });
      }
    } catch (error) {
      next(error);
    }
  };

module.exports = { createRadiologyService, getRadiologyService, updateRadiologyService, deleteRadiologyService, createRadiologyServiceScheduling, fetchRadiologyServiceSchedulingByService, fetchRadiologyServiceScheduling, createRadiologyResultTemplate, getRadiologyResultTemplate, getRadiologyServiceList, updateRadiologyResultTemplate, deleteRadiologyResultTemplate };
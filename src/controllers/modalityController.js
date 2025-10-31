const modalityService = require('../services/modalityService');

const createModality = async (req, res, next) => {
  try {
    const modality = await modalityService.createModality(req.body);
    res.status(201).json(modality);
  } catch (error) {
    next(error);
  }
};

const getModality = async (req, res, next) => {
  try {
    const { hospital_id, unit_id, department_id, sub_department_id } = req.query; // Extract query parameters
    // if (!hospital_id || !unit_id || !department_id || !sub_department_id) {
    //   return res.status(400).json({ message: 'Bad Request: hospital_id and unit_id are required.' });
    // }





    const modality = await modalityService.getModality({ hospital_id, unit_id, department_id, sub_department_id });
    if (modality && modality.length > 0) {
      res.json(modality);
    } else {
      res.status(404).json({ message: 'No modality found for the given hospital_id and unit_id' });
    }
  } catch (error) {
    next(error);
  }
};


const updateModality = async (req, res, next) => {
  try {
    const modality = await modalityService.updateModality(req.params.id, req.body);
    res.json(modality);
  } catch (error) {
    next(error);
  }
};

const deleteModality = async (req, res, next) => {
  try {
    await modalityService.deleteModality(req.params.id);
    res.status(201).json("Success");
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


const createRadiologyModalityScheduling = async (req, res, next) => {
    try {
      const result = await modalityService.createRadiologyModalityScheduling(req.body);
  
      if (result.message === 'Time overlap with existing schedule') {
        return res.status(409).json(result); // 409 Conflict
      }
  
      if (result.message === 'Modality Scheduling already exists') {
        return res.status(409).json(result); // 409 Conflict
      }
  
      res.status(201).json(result); // 201 Created
    } catch (error) {
      console.error('Controller Error:', error.message);
      res.status(500).json({ message: 'Internal Server Error', error: error.message });
    }
  };
  const fetchRadiologyModalitySchedulingByModality = async (req, res, next) => {
    try {
      const { hospital_id, unit_id, department_id, sub_department_id, modality_id, week_day } = req.query;
  
      // If `week_day` is not provided, default to the current day
      const dayOfWeek = week_day || new Date().toLocaleString('en-US', { weekday: 'long' });
  
      const filters = { hospital_id, unit_id, department_id, sub_department_id, modality_id, week_day: dayOfWeek };
      const schedules = await modalityService.fetchRadiologyModalitySchedulingByModality(filters);
  
      if (schedules.length === 0) {
        return res.status(404).json({ message: 'No modality scheduling found for the provided filters.' });
      }
      res.status(200).json({ message: 'Modality scheduling fetched successfully', data: schedules });
    } catch (error) {
      console.error('Controller Error:', error.message);
      res.status(500).json({ message: 'Internal Server Error', error: error.message });
    }
  };
  const fetchRadiologyModalityScheduling = async (req, res, next) => {
    try {
      const { hospital_id, unit_id } = req.query;
  
      if (!hospital_id || !unit_id) {
        return res.status(400).json({ message: 'Bad Request: hospital_id and unit_id are required.' });
      }
  
      const filters = { hospital_id, unit_id };
      const schedules = await modalityService.fetchRadiologyModalityScheduling(filters);
  
      if (schedules.length === 0) {
        return res.status(404).json({ message: 'No modality scheduling found for the provided hospital_id and unit_id.' });
      }
  
      res.status(200).json({ message: 'Modality scheduling fetched successfully', data: schedules });
    } catch (error) {
      console.error('Controller Error:', error.message);
      res.status(500).json({ message: 'Internal Server Error', error: error.message });
    }
  };

  const createModaServMapping = async (req, res) => {
    try {
        const modaServMappingData = req.body;
        const newModaServMapping = await modalityService.createModaServMapping(modaServMappingData);

        return res.status(201).json({
            message: 'Modality Service Mapping created successfully',
            data: newModaServMapping,
        });
    } catch (error) {
        console.error('Error in controller:', error);
        return res.status(500).json({
            message: 'Error creating Modality Service Mapping',
            error: error.message,
        });
    }
};

const fetchModaServMapping = async (req, res, next) => {
    try {
      const { hospital_id, unit_id } = req.query;
  
      if (!hospital_id || !unit_id) {
        return res.status(400).json({ message: 'Bad Request: hospital_id and unit_id are required.' });
      }
  
      const filters = { hospital_id, unit_id };
      const modalityServiceMapping = await modalityService.fetchModaServMapping(filters);
  
      if (modalityServiceMapping.length === 0) {
        return res.status(404).json({ message: 'No mapping found for the provided hospital_id and unit_id.' });
      }
  
      res.status(200).json({ message: 'Modality Service mapping fetched successfully', data: modalityServiceMapping });
    } catch (error) {
      console.error('Controller Error:', error.message);
      res.status(500).json({ message: 'Internal Server Error', error: error.message });
    }
  };


module.exports = { createModality, getModality, updateModality, deleteModality, createRadiologyModalityScheduling, fetchRadiologyModalitySchedulingByModality, fetchRadiologyModalityScheduling, createModaServMapping, fetchModaServMapping };
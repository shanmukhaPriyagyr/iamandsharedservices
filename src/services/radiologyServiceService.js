const radiologyServiceRepository = require('../repositories/radiologyServiceRepository');

const createRadiologyService = async (data) => {
  return await radiologyServiceRepository.createRadiologyService(data);
};

const getRadiologyService = async (filters) => {
  return await radiologyServiceRepository.getRadiologyService(filters);
};


const updateRadiologyService = async (id, data) => {
  return await radiologyServiceRepository.updateRadiologyService(id, data);
};

const deleteRadiologyService = async (id) => {
  return await radiologyServiceRepository.deleteRadiologyService(id);
};

// const getDepartmentById = async (id) => {
//     return await departmentRepository.findById(id);
// };
const createRadiologyServiceScheduling = async (data) => {
    try {
      const result = await radiologyServiceRepository.createRadiologyServiceScheduling(data);
  
      if (result.exists) {
        if (result.reason === 'Time overlap') {
          return { message: 'Time overlap with existing schedule', data: result.record };
        }
        return { message: 'Radiology Service Scheduling already exists', data: result.record };
      }
  
      return { message: 'Radiology Service Scheduling created successfully', data: result.record };
    } catch (error) {
      console.error('Service Error:', error.message);
      throw error;
    }
  };
  const fetchRadiologyServiceSchedulingByService = async (filters) => {
    try {
      return await radiologyServiceRepository.fetchRadiologyServiceSchedulingByService(filters);
    } catch (error) {
      console.error('Service Error:', error.message);
      throw error;
    }
  };
  const fetchRadiologyServiceScheduling = async (filters) => {
    try {
      return await radiologyServiceRepository.fetchRadiologyServiceScheduling(filters);
    } catch (error) {
      console.error('Service Error:', error.message);
      throw error;
    }
  };

  const createRadiologyResultTemplate = async (data) => {
    return await radiologyServiceRepository.createRadiologyResultTemplate(data);
  };
  
  const getRadiologyResultTemplate = async (filters) => {
    return await radiologyServiceRepository.getRadiologyResultTemplate(filters);
  };


  const updateRadiologyResultTemplate = async (id, data) => {
    return await radiologyServiceRepository.updateRadiologyResultTemplate(id, data);
  };

  const deleteRadiologyResultTemplate = async (id) => {
    return await radiologyServiceRepository.deleteRadiologyResultTemplate(id);
  };
  const getRadiologyServiceList = async (filters) => {
    return await radiologyServiceRepository.getRadiologyServiceList(filters);
  };







  
module.exports = { createRadiologyService, getRadiologyService, updateRadiologyService, deleteRadiologyService, createRadiologyServiceScheduling, fetchRadiologyServiceSchedulingByService, fetchRadiologyServiceScheduling, createRadiologyResultTemplate, getRadiologyResultTemplate, getRadiologyServiceList, updateRadiologyResultTemplate, deleteRadiologyResultTemplate };
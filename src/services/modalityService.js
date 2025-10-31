const modalityRepository = require('../repositories/modalityRepository');

const createModality = async (data) => {
  return await modalityRepository.createModality(data);
};

const getModality = async (filters) => {
  return await modalityRepository.getModality(filters);
};


const updateModality = async (id, data) => {
  return await modalityRepository.updateModality(id, data);
};

const deleteModality = async (id) => {
  return await modalityRepository.deleteModality(id);
};

// const getDepartmentById = async (id) => {
//     return await departmentRepository.findById(id);
// };
const createRadiologyModalityScheduling = async (data) => {
    try {
      const result = await modalityRepository.createRadiologyModalityScheduling(data);
  
      if (result.exists) {
        if (result.reason === 'Time overlap') {
          return { message: 'Time overlap with existing schedule', data: result.record };
        }
        return { message: 'Modality Scheduling already exists', data: result.record };
      }
  
      return { message: 'Radiology modality Scheduling created successfully', data: result.record };
    } catch (error) {
      console.error('Service Error:', error.message);
      throw error;
    }
  };
  const fetchRadiologyModalitySchedulingByModality = async (filters) => {
    try {
      return await modalityRepository.fetchRadiologyModalitySchedulingByModality(filters);
    } catch (error) {
      console.error('Service Error:', error.message);
      throw error;
    }
  };
  const fetchRadiologyModalityScheduling = async (filters) => {
    try {
      return await modalityRepository.fetchRadiologyModalityScheduling(filters);
    } catch (error) {
      console.error('Service Error:', error.message);
      throw error;
    }
  };

  const createModaServMapping = async (modaServMappingData) => {
    return await modalityRepository.createModaServMapping(modaServMappingData);
};
const fetchModaServMapping = async (filters) => {
    try {
      return await modalityRepository.fetchModaServMapping(filters);
    } catch (error) {
      console.error('Service Error:', error.message);
      throw error;
    }
  };


module.exports = { createModality, getModality, updateModality, deleteModality, createRadiologyModalityScheduling, fetchRadiologyModalitySchedulingByModality, fetchRadiologyModalityScheduling, createModaServMapping, fetchModaServMapping };
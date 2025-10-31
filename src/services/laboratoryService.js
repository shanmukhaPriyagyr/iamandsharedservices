const laboratoryRepository = require('../repositories/laboratoryRepository');

const createLaboratoryInvestigation = async (data) => {
  return await laboratoryRepository.createLaboratoryInvestigation(data);
};

const getLaboratoryInvestigation = async (filters) => {
  return await laboratoryRepository.getLaboratoryInvestigation(filters);
};


const updateLaboratoryInvestigation = async (id, data) => {
  return await laboratoryRepository.updateLaboratoryInvestigation(id, data);
};

const deleteLaboratoryInvestigation = async (id) => {
  return await laboratoryRepository.deleteLaboratoryInvestigation(id);
};




const createLaboratoryTest = async (data) => {
    return await laboratoryRepository.createLaboratoryTest(data);
  };
  
  const getLaboratoryTest = async (filters) => {
    return await laboratoryRepository.getLaboratoryTest(filters);
  };
  
  
  const updateLaboratoryTest = async (id, data) => {
    return await laboratoryRepository.updateLaboratoryTest(id, data);
  };
  
  const deleteLaboratoryTest = async (id) => {
    return await laboratoryRepository.deleteLaboratoryTest(id);
  };

  const createLaboratoryTestParameter = async (data) => {
    return await laboratoryRepository.createLaboratoryTestParameter(data);
  };
  
  const getLaboratoryTestParameter = async (filters) => {
    return await laboratoryRepository.getLaboratoryTestParameter(filters);
  };
  
  
  const updateLaboratoryTestParameter = async (id, data) => {
    return await laboratoryRepository.updateLaboratoryTestParameter(id, data);
  };
  
  const deleteLaboratoryTestParameter = async (id) => {
    return await laboratoryRepository.deleteLaboratoryTestParameter(id);
  };


  const getLaboratoryTestList = async (filters) => {
    return await laboratoryRepository.getLaboratoryTestList(filters);
  };





module.exports = { createLaboratoryInvestigation, getLaboratoryInvestigation, updateLaboratoryInvestigation, deleteLaboratoryInvestigation, createLaboratoryTest, getLaboratoryTest, updateLaboratoryTest, deleteLaboratoryTest, createLaboratoryTestParameter, getLaboratoryTestParameter, updateLaboratoryTestParameter, deleteLaboratoryTestParameter, getLaboratoryTestList };
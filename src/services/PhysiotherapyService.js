const PhysiotherapyRepository = require('../repositories/PhysiotherapyRepository');

const createPhysiotherapyService = async (data) => {
    try {
      const physiotherapyservice = await PhysiotherapyRepository.createPhysiotherapyService(data);
      return physiotherapyservice;
    } catch (error) {
      throw new Error(`Service Error: ${error.message}`);
    }
  };

  const fetchPhysiotherapyService = async (hospital_id, unit_id, specialization_id) => {
    try {
      const physiotherapyservice = await PhysiotherapyRepository.fetchPhysiotherapyService(hospital_id, unit_id, specialization_id);
      return physiotherapyservice;
    } catch (error) {
      console.error('Error in service layer:', error.message);
      throw error;
    }
  }; 


  const createPhysiotherapyCondition = async (data) => {
    try {
      const physiotherapycondition = await PhysiotherapyRepository.createPhysiotherapyCondition(data);
      return physiotherapycondition;
    } catch (error) {
      throw new Error(`Service Error: ${error.message}`);
    }
  };

  const fetchPhysiotherapyCondition = async (hospital_id, unit_id, service_id) => {
    try {
      const physiotherapycondition = await PhysiotherapyRepository.fetchPhysiotherapyCondition(hospital_id, unit_id, service_id);
      return physiotherapycondition;
    } catch (error) {
      console.error('Error in service layer:', error.message);
      throw error;
    }
  }; 



  const createPhysiotherapyTreatment = async (data) => {
    try {
      const physiotherapycondition = await PhysiotherapyRepository.createPhysiotherapyTreatment(data);
      return physiotherapycondition;
    } catch (error) {
      throw new Error(`Service Error: ${error.message}`);
    }
  };

  const fetchPhysiotherapyTreatment = async (hospital_id, unit_id, condition_id) => {
    try {
      const physiotherapytreatment = await PhysiotherapyRepository.fetchPhysiotherapyTreatment(hospital_id, unit_id, condition_id);
      return physiotherapytreatment;
    } catch (error) {
      console.error('Error in service layer:', error.message);
      throw error;
    }
  }; 




  const createPhysiotherapyExercise = async (data) => {
    try {
      const physiotherapyexercise = await PhysiotherapyRepository.createPhysiotherapyExercise(data);
      return physiotherapyexercise;
    } catch (error) {
      throw new Error(`Service Error: ${error.message}`);
    }
  };

  const fetchPhysiotherapyExercise = async (hospital_id, unit_id, treatment_id) => {
    try {
      const physiotherapyexercise = await PhysiotherapyRepository.fetchPhysiotherapyExercise(hospital_id, unit_id, treatment_id);
      return physiotherapyexercise;
    } catch (error) {
      console.error('Error in service layer:', error.message);
      throw error;
    }
  }; 
  const createPhysiotherapyTest = async (data) => {
    try {
      const physiotherapytest = await PhysiotherapyRepository.createPhysiotherapyTest(data);
      return physiotherapytest;
    } catch (error) {
      throw new Error(`Service Error: ${error.message}`);
    }
  };

  const fetchPhysiotherapyTest = async (hospital_id, unit_id) => {
    try {
      const physiotherapytest = await PhysiotherapyRepository.fetchPhysiotherapyTest(hospital_id, unit_id);
      return physiotherapytest;
    } catch (error) {
      console.error('Error in service layer:', error.message);
      throw error;
    }
  }; 

  const createPhysiotherapyTemplate = async (data) => {
    try {
      const physiotherapytemplate = await PhysiotherapyRepository.createPhysiotherapyTemplate(data);
      return physiotherapytemplate;
    } catch (error) {
      throw new Error(`Service Error: ${error.message}`);
    }
  };

  const fetchPhysiotherapyTemplate = async (hospital_id, unit_id) => {
    try {
      const physiotherapytemplate = await PhysiotherapyRepository.fetchPhysiotherapyTemplate(hospital_id, unit_id);
      return physiotherapytemplate;
    } catch (error) {
      console.error('Error in service layer:', error.message);
      throw error;
    }
  }; 




module.exports = { createPhysiotherapyService,  fetchPhysiotherapyService, createPhysiotherapyCondition, fetchPhysiotherapyCondition, createPhysiotherapyTreatment, fetchPhysiotherapyTreatment, createPhysiotherapyExercise, fetchPhysiotherapyExercise, createPhysiotherapyTest, fetchPhysiotherapyTest, createPhysiotherapyTemplate, fetchPhysiotherapyTemplate }
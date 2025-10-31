const db = require('../models');
const Hospital = db.Hospital;
const HospitalLocation = db.HospitalLocation;
const Specialization = db.Specialization;
const PhysiotherapyServiceList = db.PhysiotherapyServiceList;


const PhysiotherapyConditionList = db.PhysiotherapyConditionList;



const PhysiotherapyTreatmentList = db.PhysiotherapyTreatmentList;
const PhysiotherapyExerciseList = db.PhysiotherapyExerciseList;
const PhysiotherapyTestList = db.PhysiotherapyTestList;



const PhysiotherapyTemplateList = db.PhysiotherapyTemplateList;




const createPhysiotherapyService = async (data) => {
    try {
      
    //   const existingRecord = await PhysiotherapyServiceList.findOne({
    //     where: { service_name: data.service_name },
    //   });
  
    //   if (existingRecord) {
    //     throw new Error('Physiotherapy Service with the same name already exists');
    //   }
  
      
      const result = await PhysiotherapyServiceList.create(data);
      return result;
    } catch (error) {
      throw new Error(`Repository Error: ${error.message}`);
    }
  };


  const fetchPhysiotherapyService = async (hospital_id, unit_id, specialization_id) => {
    try {
      

      const physiotherapyservice = await PhysiotherapyServiceList.findAll({
        where: {
          hospital_id : hospital_id,
          unit_id : unit_id,
          specialization_id : specialization_id
        },
      }

      );
  
      
      return physiotherapyservice;
    } catch (error) {
      console.error('Error in fetching physiotherapy service:', error.message);
      throw error;
    }
  };




  const createPhysiotherapyCondition = async (data) => {
    try {







      const result = await PhysiotherapyConditionList.create(data);
      return result;
    } catch (error) {
      throw new Error(`Repository Error: ${error.message}`);
    }
  };


  const fetchPhysiotherapyCondition = async (hospital_id, unit_id, service_id) => {
    try {
      

      const physiotherapycondition = await PhysiotherapyConditionList.findAll({
        where: {
          hospital_id : hospital_id,
          unit_id : unit_id,
          service_id : service_id
        },
      }

      );
  
      
      return physiotherapycondition;
    } catch (error) {
      console.error('Error in fetching physiotherapy condition:', error.message);
      throw error;
    }
  };




  const createPhysiotherapyTreatment = async (data) => {
    try {







      const result = await PhysiotherapyTreatmentList.create(data);
      return result;
    } catch (error) {
      throw new Error(`Repository Error: ${error.message}`);
    }
  };


  const fetchPhysiotherapyTreatment = async (hospital_id, unit_id, condition_id) => {
    try {
      

      const physiotherapytreatment = await PhysiotherapyTreatmentList.findAll({
        where: {
          hospital_id : hospital_id,
          unit_id : unit_id,
          condition_id : condition_id
        },
      }

      );
  
      
      return physiotherapytreatment;
    } catch (error) {
      console.error('Error in fetching physiotherapy treatment:', error.message);
      throw error;
    }
  };

  const createPhysiotherapyExercise = async (data) => {
    try {







      const result = await PhysiotherapyExerciseList.create(data);
      return result;
    } catch (error) {
      throw new Error(`Repository Error: ${error.message}`);
    }
  };


  const fetchPhysiotherapyExercise = async (hospital_id, unit_id, treatment_id) => {
    try {
      

      const physiotherapyexercise = await PhysiotherapyExerciseList.findAll({
        where: {
          hospital_id : hospital_id,
          unit_id : unit_id,
          treatment_id : treatment_id
        },
      }

      );
  
      
      return physiotherapyexercise;
    } catch (error) {
      console.error('Error in fetching physiotherapy exercise:', error.message);
      throw error;
    }
  };





  const createPhysiotherapyTest = async (data) => {
    try {







      const result = await PhysiotherapyTestList.create(data);
      return result;
    } catch (error) {
      throw new Error(`Repository Error: ${error.message}`);
    }
  };


  const fetchPhysiotherapyTest = async (hospital_id, unit_id) => {
    try {
      

      const physiotherapytest = await PhysiotherapyTestList.findAll({
        where: {
          hospital_id : hospital_id,
          unit_id : unit_id
        },
      }

      );
  
      
      return physiotherapytest;
    } catch (error) {
      console.error('Error in fetching physiotherapy test:', error.message);
      throw error;
    }
  };




  const createPhysiotherapyTemplate = async (data) => {
    try {
      
    //   const existingRecord = await PhysiotherapyServiceList.findOne({
    //     where: { service_name: data.service_name },
    //   });
  
    //   if (existingRecord) {
    //     throw new Error('Physiotherapy Service with the same name already exists');
    //   }
  
      
      const result = await PhysiotherapyTemplateList.create(data);
      return result;
    } catch (error) {
      throw new Error(`Repository Error: ${error.message}`);
    }
  };


  const fetchPhysiotherapyTemplate = async (hospital_id, unit_id) => {
    try {
      

      const physiotherapytemplate = await PhysiotherapyTemplateList.findAll({
        where: {
          hospital_id : hospital_id,
          unit_id : unit_id
        },
      }

      );
  
      
      return physiotherapytemplate;
    } catch (error) {
      console.error('Error in fetching physiotherapy template:', error.message);
      throw error;
    }
  };











module.exports = { createPhysiotherapyService, fetchPhysiotherapyService, createPhysiotherapyCondition, fetchPhysiotherapyCondition, createPhysiotherapyTreatment, fetchPhysiotherapyTreatment, createPhysiotherapyExercise, fetchPhysiotherapyExercise, createPhysiotherapyTest, fetchPhysiotherapyTest, createPhysiotherapyTemplate, fetchPhysiotherapyTemplate }
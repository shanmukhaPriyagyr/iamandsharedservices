const PhysiotherapyService = require('../services/PhysiotherapyService');

const createPhysiotherapyService = async (req, res) => {
    try {
      const physiotherapyserviceData = req.body;
      const physiotherapyservice = await PhysiotherapyService.createPhysiotherapyService(physiotherapyserviceData);
      res.status(201).json({
        message: 'Physiotherapy Service created successfully',
        data: physiotherapyservice,
      });
    } catch (error) {
      if (error.message.includes('already exists')) {
        return res.status(409).json({
          message: error.message,
        });
      }
      res.status(500).json({
        message: 'Error creating Physiotherapy Service',
        error: error.message,
      });
    }
  };
  const fetchPhysiotherapyService = async (req, res, next) => {
    try {
      const { hospital_id, unit_id, specialization_id } = req.query;
    
        if (!hospital_id || !unit_id || !specialization_id) {
          return res
            .status(400)
            .json({ message: 'Bad Request: hospital_id, unit_id, specialization_id is required.' });
        }
      const physiotherapyservice = await PhysiotherapyService.fetchPhysiotherapyService(hospital_id, unit_id, specialization_id);
      if (physiotherapyservice) {
        res.json(physiotherapyservice);
      } else {
        res.status(404).json({ message: 'No Physiotherapy service found.' });
      }
    } catch (error) {
      next(error);
    }
  };


  const createPhysiotherapyCondition = async (req, res) => {
    try {
      const physiotherapyconditionData = req.body;
      const physiotherapycondition = await PhysiotherapyService.createPhysiotherapyCondition(physiotherapyconditionData);
      res.status(201).json({
        message: 'Physiotherapy Condition created successfully',
        data: physiotherapycondition,
      });
    } catch (error) {
      if (error.message.includes('already exists')) {
        return res.status(409).json({
          message: error.message,
        });
      }
      res.status(500).json({
        message: 'Error creating Physiotherapy Condition',
        error: error.message,
      });
    }
  };
  const fetchPhysiotherapyCondition = async (req, res, next) => {
    try {
      const { hospital_id, unit_id, service_id } = req.query;
    
        if (!hospital_id || !unit_id || !service_id) {
          return res
            .status(400)
            .json({ message: 'Bad Request: hospital_id, unit_id, service_id is required.' });
        }
      const physiotherapycondition = await PhysiotherapyService.fetchPhysiotherapyCondition(hospital_id, unit_id, service_id);
      if (physiotherapycondition) {
        res.json(physiotherapycondition);
      } else {
        res.status(404).json({ message: 'No Physiotherapy Condition found.' });
      }
    } catch (error) {
      next(error);
    }
  };

  const createPhysiotherapyTreatment = async (req, res) => {
    try {
      const physiotherapytreatmentData = req.body;
      const physiotherapytreatment = await PhysiotherapyService.createPhysiotherapyTreatment(physiotherapytreatmentData);
      res.status(201).json({
        message: 'Physiotherapy Treatment created successfully',
        data: physiotherapytreatment,
      });
    } catch (error) {
      if (error.message.includes('already exists')) {
        return res.status(409).json({
          message: error.message,
        });
      }
      res.status(500).json({
        message: 'Error creating Physiotherapy Treatment',
        error: error.message,
      });
    }
  };
  const fetchPhysiotherapyTreatment = async (req, res, next) => {
    try {
      const { hospital_id, unit_id, condition_id } = req.query;
    
        if (!hospital_id || !unit_id || !condition_id) {
          return res
            .status(400)
            .json({ message: 'Bad Request: hospital_id, unit_id is required.' });
        }
      const physiotherapytreatment = await PhysiotherapyService.fetchPhysiotherapyTreatment(hospital_id, unit_id, condition_id);
      if (physiotherapytreatment) {
        res.json(physiotherapytreatment);
      } else {
        res.status(404).json({ message: 'No Physiotherapy Treatment found.' });
      }
    } catch (error) {
      next(error);
    }
  };


  const createPhysiotherapyExercise = async (req, res) => {
    try {
      const physiotherapyexerciseData = req.body;
      const physiotherapyexercise = await PhysiotherapyService.createPhysiotherapyExercise(physiotherapyexerciseData);
      res.status(201).json({
        message: 'Physiotherapy Exercise created successfully',
        data: physiotherapyexercise,
      });
    } catch (error) {
      if (error.message.includes('already exists')) {
        return res.status(409).json({
          message: error.message,
        });
      }
      res.status(500).json({
        message: 'Error creating Physiotherapy Exercise',
        error: error.message,
      });
    }
  };
  const fetchPhysiotherapyExercise = async (req, res, next) => {
    try {
      const { hospital_id, unit_id, treatment_id } = req.query;
    
        if (!hospital_id || !unit_id || !treatment_id) {
          return res
            .status(400)
            .json({ message: 'Bad Request: hospital_id, treatment_id is required.' });
        }
      const physiotherapyexercise = await PhysiotherapyService.fetchPhysiotherapyExercise(hospital_id, unit_id, treatment_id);
      if (physiotherapyexercise) {
        res.json(physiotherapyexercise);
      } else {
        res.status(404).json({ message: 'No Physiotherapy Exercise found.' });
      }
    } catch (error) {
      next(error);
    }
  };


  const createPhysiotherapyTest = async (req, res) => {
    try {
      const physiotherapytestData = req.body;
      const physiotherapytest = await PhysiotherapyService.createPhysiotherapyTest(physiotherapytestData);
      res.status(201).json({
        message: 'Physiotherapy Test created successfully',
        data: physiotherapytest,
      });
    } catch (error) {
      if (error.message.includes('already exists')) {
        return res.status(409).json({
          message: error.message,
        });
      }
      res.status(500).json({
        message: 'Error creating Physiotherapy Test',
        error: error.message,
      });
    }
  };
  const fetchPhysiotherapyTest = async (req, res, next) => {
    try {
      const { hospital_id, unit_id } = req.query;
    
        if (!hospital_id || !unit_id) {
          return res
            .status(400)
            .json({ message: 'Bad Request: hospital_id, unit_id is required.' });
        }
      const physiotherapytest = await PhysiotherapyService.fetchPhysiotherapyTest(hospital_id, unit_id);
      if (physiotherapytest) {
        res.json(physiotherapytest);
      } else {
        res.status(404).json({ message: 'No Physiotherapy Test found.' });
      }
    } catch (error) {
      next(error);
    }
  };







  const createPhysiotherapyTemplate = async (req, res) => {
    try {
      const physiotherapytemplateData = req.body;
      const physiotherapytemplate = await PhysiotherapyService.createPhysiotherapyTemplate(physiotherapytemplateData);
      res.status(201).json({
        message: 'Physiotherapy Template created successfully',
        data: physiotherapytemplate,
      });
    } catch (error) {
      if (error.message.includes('already exists')) {
        return res.status(409).json({
          message: error.message,
        });
      }
      res.status(500).json({
        message: 'Error creating Physiotherapy Template',
        error: error.message,
      });
    }
  };
  const fetchPhysiotherapyTemplate = async (req, res, next) => {
    try {
      const { hospital_id, unit_id } = req.query;
    
        if (!hospital_id || !unit_id) {
          return res
            .status(400)
            .json({ message: 'Bad Request: hospital_id, unit_id is required.' });
        }
      const physiotherapytemplate = await PhysiotherapyService.fetchPhysiotherapyTemplate(hospital_id, unit_id);
      if (physiotherapytemplate) {
        res.json(physiotherapytemplate);
      } else {
        res.status(404).json({ message: 'No Physiotherapy template found.' });
      }
    } catch (error) {
      next(error);
    }
  };
module.exports = { createPhysiotherapyService, fetchPhysiotherapyService, createPhysiotherapyCondition, fetchPhysiotherapyCondition, createPhysiotherapyTreatment, fetchPhysiotherapyTreatment, createPhysiotherapyExercise, fetchPhysiotherapyExercise, createPhysiotherapyTest, fetchPhysiotherapyTest, createPhysiotherapyTemplate, fetchPhysiotherapyTemplate }
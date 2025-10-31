const specializationService = require('../services/specializationService');

const createSpecialization = async (req, res, next) => {
    try {
      const { hospital_id, unit_id, specialization_name, is_active } = req.body;
  
      // Validate required fields
      if (!hospital_id || !unit_id || !specialization_name || is_active === undefined) {
        return res.status(400).json({ 
          message: 'Bad Request: hospital_id, unit_id, specialization_name, and is_active are required.' 
        });
      }
  
      // Call the service to create the specialization entry
      const newSpecialization = await specializationService.createSpecialization(req.body);
  
      res.status(201).json(newSpecialization);
    } catch (error) {
      next(error);
    }
  };
  
  

  const fetchSpecialization = async (req, res, next) => {
    try {
      const { hospital_id, unit_id } = req.query;
  
      // Ensure hospital_id and unit_id are provided
      if (!hospital_id || !unit_id) {
        return res.status(400).json({ message: 'Bad Request: hospital_id and unit_id are required.' });
      }
  
      // Fetch the specialization data
      const specializationData = await specializationService.fetchSpecialization(hospital_id, unit_id);
  
      if (specializationData && specializationData.length > 0) {
        res.json(specializationData);
      } else {
        res.status(404).json({ message: 'No specialization found' });
      }
    } catch (error) {
      next(error);
    }
  };

  const getSpecializationById = async (req, res, next) => {
    try {
      const Specialization = await specializationService.getSpecializationById(req.params.id);
      if (!Specialization) return res.status(404).json({ message: 'Specialization not found' });
      res.json(Specialization);
    } catch (error) {
      next(error);
    }
  };
  
  const updateSpecialization = async (req, res, next) => {
    try {
      const updatedSpecialization = await specializationService.updateSpecialization(req.params.id, req.body);
      res.json(updatedSpecialization);
    } catch (error) {
      next(error);
    }
  };
  
  const deleteSpecialization = async (req, res, next) => {
    try {
      await specializationService.deleteSpecialization(req.params.id);
      res.status(204).end();
    } catch (error) {
      next(error);
    }
  };
  
module.exports = { createSpecialization, fetchSpecialization,  getSpecializationById,
  updateSpecialization,
  deleteSpecialization };
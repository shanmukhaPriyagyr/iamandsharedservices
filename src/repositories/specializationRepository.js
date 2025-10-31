const db = require('../models'); 
const Specialization  = db.Specialization;
const Hospital  = db.Hospital;
const HospitalLocation  = db.HospitalLocation;
const createSpecialization = async (specializationData) => {
    try {
      const { hospital_id, unit_id, specialization_name, is_active } = specializationData;
  
      // Check if a specialization with the same name already exists in the given hospital and unit
      const existingSpecialization = await Specialization.findOne({
        where: {
          hospital_id,
          unit_id,
          specialization_name,
        },
      });
  
      if (existingSpecialization) {
        throw new Error('Specialization with this name already exists for the given hospital and unit');
      }
  
      // Create the new specialization in the database
      const newSpecialization = await Specialization.create({
        hospital_id,
        unit_id,
        specialization_name,
        is_active,
      });
  
      return newSpecialization;
    } catch (error) {
      console.error('Error creating specialization in repository:', error.message);
      throw error; // Rethrow error to be handled by the service or controller
    }
  };
  

  const fetchSpecialization = async (hospital_id, unit_id) => {
    try {
      const specializationData = await Specialization.findAll({
        where: {
          hospital_id: hospital_id,
          unit_id: unit_id,
        },
        include: [
          { model: Hospital, as: 'hospital' },  // Include related Hospital model
          { model: HospitalLocation, as: 'hospitalLocation' }  // Include related HospitalLocation model
        ],
      });
  
      return specializationData;
    } catch (error) {
      console.error('Error fetching specialization data:', error.message);
      throw error;
    }
  };
  
  const getSpecializationById = async (id) => {
    return await Specialization.findByPk(id);
  };
  
  const updateSpecialization = async (id, data) => {
    const specializationData = await Specialization.findByPk(id);
    if (!specializationData) throw new Error('Specialization not found');
    return await specializationData.update(data);
  };
  
  const deleteSpecialization = async (id) => {
    const specializationData = await Specialization.findByPk(id);
    if (!specializationData) throw new Error('Specialization not found');
    return await specializationData.destroy();
  };

module.exports = { createSpecialization, fetchSpecialization,  getSpecializationById,
  updateSpecialization,
  deleteSpecialization, };
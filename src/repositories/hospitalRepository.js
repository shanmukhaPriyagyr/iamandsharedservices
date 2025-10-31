const db = require('../models'); 
const Hospital = db.Hospital;
const Group = db.Group;

const createHospital = async (data) => {
  const { group_id, name, location, contact_info, is_active } = data;

  const group = await Group.findByPk(group_id);
  if (!group) throw new Error('Invalid group');

  return await Hospital.create({ group_id, name, location, contact_info, is_active });
};

const getHospitals = async () => {
  return await Hospital.findAll({ include: [{ model: Group, as: 'group' }] });
};

const updateHospital = async (id, data) => {
  const hospital = await Hospital.findByPk(id);
  if (!hospital) throw new Error('Hospital not found');

  const { group_id, name, location, contact_info, is_active } = data;
  return await hospital.update({ group_id, name, location, contact_info, is_active });
};

const deleteHospital = async (id) => {
  const hospital = await Hospital.findByPk(id);
  if (!hospital) throw new Error('Hospital not found');
  return await hospital.destroy();
};

const findById = async (id) => {
  return await Hospital.findByPk(id, {
    include: [{ model: Group, as: 'group' }]
  });
};

module.exports = { createHospital, getHospitals, updateHospital, deleteHospital, findById };

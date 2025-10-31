const db = require('../models'); 
const Unit = db.Un;
const Department = db.Departme;
const Hospital = db.Hospit;

const createUnit = async (data) => {
  const { hospital_id, department_id, name, description, unit_head, is_active } = data;

  const department = await Department.findByPk(department_id);
  const hospital = await Hospital.findByPk(hospital_id);

  if (!department || !hospital) throw new Error('Invalid hospital or department');

  return await Unit.create({ hospital_id, department_id, name, description, unit_head, is_active });
};

const getUnits = async () => {
  return await Unit.findAll({
    include: [
      { model: Department, as: 'department' },
      { model: Hospital, as: 'hospital' },
    ],
  });
};

const updateUnit = async (id, data) => {
  const unit = await Unit.findByPk(id);
  if (!unit) throw new Error('Unit not found');

  const { hospital_id, department_id, name, description, unit_head, is_active } = data;
  return await unit.update({ hospital_id, department_id, name, description, unit_head, is_active });
};

const deleteUnit = async (id) => {
  const unit = await Unit.findByPk(id);
  if (!unit) throw new Error('Unit not found');
  return await unit.destroy();
};

const findById = async (id) => {
  return await Unit.findByPk(id, {
    include: [
      { model: Department, as: 'department' },
      { model: Hospital, as: 'hospital' },
    ],
  });
};

module.exports = { createUnit, getUnits, updateUnit, deleteUnit, findById };

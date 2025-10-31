const db = require('../models'); // Import the `db` object that includes all models
const Group = db.Group; // Access the `Group` model from `db`


const createGroup = async (data) => {
  const { name, address, contact_info } = data;
  return await Group.create({ name, address, contact_info });
};

const getGroups = async () => {
  return await Group.findAll();
};

const updateGroup = async (id, data) => {
  const group = await Group.findByPk(id);
  if (!group) throw new Error('Group not found');

  const { name, address, contact_info } = data;
  return await group.update({ name, address, contact_info });
};

const deleteGroup = async (id) => {
  const group = await Group.findByPk(id);
  if (!group) throw new Error('Group not found');
  return await group.destroy();
};

const findById = async (id) => {
  return await Group.findByPk(id);
};

module.exports = { createGroup, getGroups, updateGroup, deleteGroup, findById };

const groupRepository = require('../repositories/groupRepository');

const createGroup = async (data) => {
  return await groupRepository.createGroup(data);
};

const getGroups = async () => {
  return await groupRepository.getGroups();
};

const updateGroup = async (id, data) => {
  return await groupRepository.updateGroup(id, data);
};

const deleteGroup = async (id) => {
  return await groupRepository.deleteGroup(id);
};

const getGroupById = async (id) => {
    return await groupRepository.findById(id);
  };

module.exports = { createGroup, getGroups, updateGroup, deleteGroup, getGroupById};

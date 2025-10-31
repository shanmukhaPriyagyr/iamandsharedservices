const roleRepository = require('../repositories/roleRepository');

const createRole = async (roleData) => {
  return await roleRepository.createRole(roleData);
};


const fetchRole = async ({ hospital_id, unit_id }) => {
  return await roleRepository.fetchRole({ hospital_id, unit_id });
};



  const updateRole = async (id, roleData) => {
    return await roleRepository.updateRole(id, roleData);
  };








  const deleteRole = async (id) => {
    return await roleRepository.deleteRole(id);
  };

module.exports = { createRole, fetchRole, updateRole, deleteRole };
const roleService = require('../services/roleService');

const createRole = async (req, res, next) => {
  try {
    // Extract mandatory fields from req.body
    const { hospital_id, unit_id, roleName, description, is_doctor, is_nurse, isActive } = req.body;

    // Validate all mandatory fields
    if (!hospital_id || !unit_id || !roleName || isActive === undefined) {
      return res.status(400).json({ message: 'Bad Request: All fields are required (hospital_id, unit_id, roleName, is_active).' });
    }

    // Proceed to create the role
    const newRole = await roleService.createRole({ hospital_id, unit_id, roleName, description, is_doctor, is_nurse, isActive });
    res.status(201).json(newRole);
  } catch (error) {
    next(error);
  }
};



const fetchRole = async (req, res, next) => {
  try {
    const { hospital_id, unit_id } = req.query;

    // Validate the presence of required query parameters
    if (!hospital_id || !unit_id) {
      return res.status(400).json({ message: 'Bad Request: hospital_id and unit_id are required.' });
    }

    // Fetch roles based on hospital_id and unit_id
    const roles = await roleService.fetchRole({ hospital_id, unit_id });

    if (roles && roles.length > 0) {
      res.json(roles);
    } else {
      res.status(404).json({ message: 'No roles found for the given hospital_id and unit_id' });
    }
  } catch (error) {
    next(error);
  }
};
const updateRole = async (req, res, next) => {
  try {
    const { id, ...roleData } = req.body; // Extract ID and remaining role fields

    console.log("Received data:", req.body);  // Log to confirm

    if (!id) {
      return res.status(400).json({ message: 'Bad Request: id is required.' });
    }

    const updatedRole = await roleService.updateRole(id, roleData);

    if (updatedRole) {
      res.status(200).json(updatedRole);  // Successfully updated
    } else {
      res.status(404).json({ message: 'Role not found' });  // If no role found
    }
  } catch (error) {
    next(error);  // Handle any errors
  }
};


  


  const deleteRole = async (req, res, next) => {
    try {
      const { id } = req.query; // Retrieve the id from the query parameter
  
      if (!id) {
        return res.status(400).json({ message: 'Bad Request: id is required.' });
      }
      // Call service to delete the role
      const result = await roleService.deleteRole(id);

      if (result) {
        res.status(200).json({ message: 'Role deleted successfully' });
      } else {
        res.status(404).json({ message: 'Role not found' });
      }
    } catch (error) {
      next(error);
    }
  };
module.exports = { createRole, fetchRole, updateRole, deleteRole };
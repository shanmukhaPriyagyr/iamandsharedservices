const db = require('../models'); 
const Role  = db.Role;
const Hospital = db.Hospital;
const HospitalLocation = db.HospitalLocation;
const createRole = async ({ hospital_id, unit_id, roleName, description, is_doctor, is_nurse, isActive }) => {
  try {
    // Check if the role already exists for the given hospital and unit
    const existingRole = await Role.findOne({
      where: {
        hospital_id: hospital_id,
        unit_id: unit_id,
        roleName: roleName,
      },
    });

    if (existingRole) {
      throw new Error('Role already exists for the given hospital and unit');
    }

    // Create the new role in the database
    const newRole = await Role.create({ hospital_id, unit_id, roleName, description, is_doctor, is_nurse, isActive });

    return newRole;
  } catch (error) {
    console.error('Error creating role in repository:', error.message);
    throw error; // Rethrow error to be handled by the service or controller
  }
};





const fetchRole = async ({ hospital_id, unit_id }) => {
  try {
    // Fetch roles filtered by hospital_id and unit_id, including related models
    const roles = await Role.findAll({
      where: {
        hospital_id: hospital_id,
        unit_id: unit_id,
      },
      include: [
        {
          model: Hospital,
          as: 'hospital',
        },
        {
          model: HospitalLocation,
          as: 'hospitalLocation',
        },
      ],
    });

    return roles;
  } catch (error) {
    console.error('Error fetching roles:', error.message);
    throw error;
  }
};
const updateRole = async (id, roleData) => {
  try {
    console.log("Updating role with data:", roleData); // Log data for debugging

    // Perform the update, ensuring returning: true to get the updated row(s)
    const [rowsUpdated] = await Role.update(roleData, {
      where: { id },
      returning: true,  // Ensures updated data is returned
    });

    // Check if any rows were updated
    if (rowsUpdated === 0) {
      console.log('Role not found or no changes made.');
      return { message: 'Role not found or no changes made.' }; // Inform about no update
    }

    console.log('Role updated successfully');
    return { message: 'Role updated successfully' };  // Confirmation message
  } catch (error) {
    console.error('Error updating role:', error.message);
    throw error;
  }
};

const deleteRole = async (id) => {
  try {
    const result = await Role.destroy({
      where: { id }  // Delete the role where the id matches
    });

    // Return true if the row was deleted (result > 0), otherwise false
    return result > 0;
  } catch (error) {
    console.error('Error deleting role:', error.message);
    throw error;  // Rethrow the error to be caught by the service
  }
};


module.exports = { createRole, fetchRole, updateRole, deleteRole };
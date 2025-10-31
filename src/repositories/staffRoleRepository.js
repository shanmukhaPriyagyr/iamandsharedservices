const { Op } = require('sequelize');
const db = require('../models');
const { default: axios } = require('axios');
const StaffRole = db.StaffRole;
const { RolePermission, Module, Staff } = db;
const createStaffRole = async (staffRoleData) => {
  try {
    const moduleNames = await getModulesForRole(staffRoleData.role_id);
    const { hospital_id } = await Staff.findOne({
      where: { id: staffRoleData.staff_id },
      attributes: ['hospital_id']
    });

    if (moduleNames.length > 0) {
      const uniqueStaffCount = await getUniqueStaffCountPerModule(moduleNames, staffRoleData.staff_id, hospital_id);
      const data = JSON.stringify({
        hospitalId: hospital_id,
        modules: uniqueStaffCount
      });

      const config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: `${process.env.LICENSE_ENDPOINT}/users/api/check-module-staff-limit`,
        headers: {
          'Content-Type': 'application/json'
        },
        data: data
      };

      const response = await axios.request(config);

      if (response.data.success === true) {
        const staffRoleExists = await StaffRole.findOne({ where: { staff_id: staffRoleData.staff_id } });
        const updateStaff = await Staff.update({ role_id: staffRoleData.role_id }, { where: { id: staffRoleData.staff_id } })
        if (staffRoleExists) {
          await StaffRole.update({ role_id: staffRoleData.role_id }, { where: { staff_id: staffRoleData.staff_id } });
          return staffRoleExists;
        }

        const newStaffRole = await StaffRole.create({
          role_id: staffRoleData.role_id,
          staff_id: staffRoleData.staff_id,
          created_at: new Date()
        });

        return newStaffRole;
      } else {
        throw new Error('Module staff limit check failed.');
      }
    } else {
      throw new Error('No modules found for the given role.');
    }
  } catch (error) {
    throw new Error(`${error?.response?.data?.message || error?.message || error}`);
  }
};


const getModulesForRole = async (roleId) => {
  const rolePermissions = await RolePermission.findAll({
    where: {
      role_id: roleId,
      entityType: 'modules',
    },
    include: [{
      model: Module,
      as: 'module',
      attributes: ['name'],
    }],
  });

  return rolePermissions
    .map((permission) => permission.module?.name)
    .filter(Boolean); // Remove undefined/null names
};

/**
* Get unique staff count per module, excluding a specific staff_id
* @param {string[]} moduleNames - List of module names (e.g., ['OPD', 'Lab'])
* @param {number|string} excludeStaffId - Staff ID to exclude from the count
* @returns {Promise<Object>} - Object with module name as key and unique staff count as value
*/
const getUniqueStaffCountPerModule = async (moduleNames, excludeStaffId, hospital_id) => {
  try {
    if (!Array.isArray(moduleNames) || moduleNames.length === 0) return {};

    const modules = await Module.findAll({
      where: {
        name: { [Op.in]: moduleNames },
      },
      attributes: ['id', 'name'],
    });

    const moduleIdNameMap = {};
    modules.forEach(mod => {
      moduleIdNameMap[mod.id] = mod.name;
    });

    const result = {};

    for (const module of modules) {
      const permissions = await RolePermission.findAll({
        where: {
          entityType: 'modules',
          entityId: module.id,
        },
        attributes: ['role_id'],
        group: ['role_id'],
      });

      const roleIds = permissions.map(p => p.role_id);
      if (roleIds.length === 0) {
        result[module.name] = 0;
        continue;
      }

      const staffRoles = await StaffRole.findAll({
        where: {
          role_id: { [Op.in]: roleIds },
          staff_id: { [Op.ne]: excludeStaffId },
        },
        include: [
          {
            model: Staff,
            as: 'staff',
            where: {
              hospital_id: hospital_id
            },
            attributes: []
          }
        ],
        attributes: ['staff_id'],
        group: ['staff_id'],
      });

      result[module.name] = staffRoles.length;
    }

    return result;
  } catch (error) {
    console.error('Error in getUniqueStaffCountPerModule:', error.message);
    throw error;
  }
};

const fetchStaffRole = async (staff_id) => {
  try {
    // Fetch staff role from the database where staff_id matches
    const staffRoleData = await StaffRole.findAll({
      where: { staff_id: staff_id }, // Filter by staff_id
    });

    return staffRoleData;
  } catch (error) {
    console.error('Error in repository: ', error.message);
    throw error; // Rethrow error to be handled in service
  }
};

const updateStaffRole = async (id, roleData) => {
  try {
    const { roleName } = roleData;  // Extract roleName from roleData
    console.log("Updating role with data:", roleName);  // Log to confirm roleName is being passed correctly

    // Perform the update, ensure returning: true to get the updated row(s)
    const [rowsUpdated] = await role.update({ roleName }, {
      where: { id },
      returning: true,  // No need to return anything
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
const deleteStaffRole = async (id) => {
  try {
    const result = await role.destroy({
      where: { id }  // Delete the role where the id matches
    });

    // Return true if the row was deleted (result > 0), otherwise false
    return result > 0;
  } catch (error) {
    console.error('Error deleting role:', error.message);
    throw error;  // Rethrow the error to be caught by the service
  }
};

const getModuleWiseStaffCount = async (req) => {
  try {
    const { hospital_id, unit_id, module_id } = req.query;

    if (!hospital_id) {
      throw new Error('hospital_id is required');
    }

    // Build module filter
    const moduleFilter = {};
    if (module_id) {
      moduleFilter.id = module_id;
    }

    const modules = await Module.findAll({
      where: moduleFilter,
      attributes: ['id', 'name']
    });

    const result = {};

    for (const module of modules) {
      const permissions = await RolePermission.findAll({
        where: {
          entityType: 'modules',
          entityId: module.id
        },
        attributes: ['role_id'],
        group: ['role_id']
      });

      const roleIds = permissions.map(p => p.role_id);
      if (roleIds.length === 0) {
        result[module.name] = {
          count: 0,
          employee_ids: []
        };
        continue;
      }

      // Build staff filter
      const staffFilter = {
        hospital_id: hospital_id
      };
      if (unit_id) {
        staffFilter.unit_id = unit_id;
      }

      const staffRoles = await StaffRole.findAll({
        where: {
          role_id: { [Op.in]: roleIds }
        },
        include: [
          {
            model: Staff,
            as: 'staff',
            where: staffFilter,
            attributes: ['employee_id', 'unit_id']
          }
        ],
        attributes: ['staff_id'],
        group: ['staff_id']
      });

      const employeeIds = staffRoles.map(sr => sr.staff.employee_id);
      
      result[module.name] = {
        count: staffRoles.length,
        employee_ids: employeeIds
      };
    }

    return result;
  } catch (error) {
    console.error('Error in getModuleWiseStaffCount:', error);
    throw error;
  }
};

module.exports = { createStaffRole, fetchStaffRole, updateStaffRole, deleteStaffRole, getModuleWiseStaffCount };
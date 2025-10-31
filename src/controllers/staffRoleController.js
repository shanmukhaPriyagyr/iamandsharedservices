const staffRoleService = require('../services/staffRoleService');

const createStaffRole = async (req, res, next) => {
    try {
      const { role_id, staff_id } = req.body;
  
      // Validate required fields
      if (!role_id || !staff_id) {
        return res.status(400).json({ message: 'Bad Request: role_id and staff_id are required.' });
      }
  
      // Call the service to create the staff role
      const newStaffRole = await staffRoleService.createStaffRole({ role_id, staff_id });
  
      res.status(201).json(newStaffRole);
    } catch (error) {
      next(error); // Error handling middleware
    }
  };
  


  const fetchStaffRole = async (req, res, next) => {
    try {
      // Extract staff_id from query parameters
      const { staff_id } = req.query;
  
      // Check if staff_id is provided in the query
      if (!staff_id) {
        return res.status(400).json({ message: 'Bad Request: staff_id is required.' });
      }
  
      // Call the service to fetch staff role based on staff_id
      const staffRole = await staffRoleService.fetchStaffRole(staff_id);
  
      // Check if staff role were found for the given staff_id
      if (staffRole && staffRole.length > 0) {
        res.json(staffRole);
      } else {
        res.status(404).json({ message: 'No staff role found for the given staff_id' });
      }
    } catch (error) {
      next(error); // Error handling middleware
    }
  };

  const getModuleWiseStaffCount = async (req, res, next) => {
    try {
      const staffRole = await staffRoleService.getModuleWiseStaffCount(req);
        res.json(staffRole);
    } catch (error) {
      next(error);
    }
  };
module.exports = { createStaffRole, fetchStaffRole, getModuleWiseStaffCount };
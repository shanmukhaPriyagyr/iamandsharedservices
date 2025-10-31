const staffService = require('../services/staffService');

const createStaff = async (req, res, next) => {
  try {
    const {
      hospital_id,
      unit_id,
      employee_type,
      department_id,
      designation_id,
      role_id,
      specialization_id,
      salutation,
      first_name,
      middle_name,
      last_name,
      gender,
      blood_group,
      date_of_birth,
      marital_status,
      phone,
      emergency_contact,
      email,
      date_of_joining,
      national_identification,
      identification_number,
      cur_street,
      cur_city,
      cur_state,
      cur_pincode,
      per_street,
      per_city,
      per_state,
      per_pincode,
      qualification,
      work_exp,
      overtime_allowed,
      working_on_holidays,
      is_active,
      upload_photo,
      notes,
      doctor_registration_no,
    } = req.body;

    // Validate required fields
    if (!department_id || !designation_id || !role_id || !specialization_id || !first_name || !email || !phone) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Call the service to create the staff entry
    const newStaff = await staffService.createStaff(req.body);

    // Return the newly created staff entry
    res.status(201).json(newStaff);
  } catch (error) {
    console.error('Error in createStaff controller:', error.message);
    next(error);
  }
};








const fetchStaff = async (req, res, next) => {
  try {
    const { hospital_id, unit_id } = req.query;

    // Validate that at least one of hospital_id or unit_id is provided
    if (!hospital_id && !unit_id) {
      return res.status(400).json({ message: 'Either hospital_id or unit_id is required.' });
    }

    // Fetch the staff data based on hospital_id and unit_id
    const staffData = await staffService.fetchStaff(hospital_id, unit_id);

    if (staffData && staffData.length > 0) {
      res.json(staffData);
    } else {
      res.status(404).json({ message: 'Staff not found for the given hospital_id or unit_id' });
    }
  } catch (error) {
    next(error);
  }
};


const updateStaff = async (req, res, next) => {
  try {
    const { employee_id } = req.body; // Get employee_id from the route params
    const {
      hospital_id,
      unit_id,
      employee_type,
      department_id,
      designation_id,
      role_id,
      specialization_id,
      salutation,
      first_name,
      middle_name,
      last_name,
      gender,
      blood_group,
      date_of_birth,
      marital_status,
      phone,
      emergency_contact,
      email,
      date_of_joining,
      national_identification,
      identification_number,
      cur_street,
      cur_city,
      cur_state,
      cur_pincode,
      per_street,
      per_city,
      per_state,
      per_pincode,
      qualification,
      work_exp,
      overtime_allowed,
      working_on_holidays,
      is_active,
      upload_photo,
      notes,
      doctor_registration_no,
    } = req.body;

    // Validate required fields
    if (!employee_id || !first_name || !email || !phone) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Call the service to update the staff record
    const updatedStaff = await staffService.updateStaff(employee_id, req.body);

    // Return the updated staff entry
    res.status(200).json(updatedStaff);
  } catch (error) {
    console.error('Error in updateStaff controller:', error.message);
    next(error);
  }
};

  
const cancelStaff = async (req, res, next) => {
  try {
    const { employee_id } = req.body;

    // Check if employee_id is provided
    if (!employee_id) {
      return res.status(400).json({ message: 'Employee ID is required' });
    }

    // Call the service to update is_active to false
    const updatedStaff = await staffService.cancelStaff(employee_id);

    if (!updatedStaff) {
      return res.status(404).json({ message: 'Staff not found' });
    }

    // Return the updated staff record
    res.status(200).json({
      message: 'Staff deactivated successfully',
      staff: updatedStaff,
    });
  } catch (error) {
    console.error('Error in cancelStaff controller:', error.message);
    next(error);
  }
};
const createLeave = async (req, res, next) => {
  try {
    // Get leave data from the request body
    const leaveRequests = Array.isArray(req.body) ? req.body : [req.body]; // Convert single object to an array

    if (!leaveRequests.length) {
      return res.status(400).json({ message: 'No leave requests provided' });
    }

    // Validate required fields for each leave request
    for (const leaveData of leaveRequests) {
      const { employee_id, leave_start_date, leave_end_date } = leaveData;
      if (!employee_id || !leave_start_date || !leave_end_date) {
        return res
          .status(400)
          .json({ message: 'Missing required fields in one or more leave requests' });
      }
    }

    const results = [];

    // Process each leave request individually
    for (const leaveData of leaveRequests) {
      try {
        const newLeave = await staffService.createLeave(leaveData); // Call service for each leave request
        results.push({
          success: true,
          data: newLeave,
        });
      } catch (error) {
        console.error(`Error processing leave request for employee_id: ${leaveData.employee_id}`, error.message);
        results.push({
          success: false,
          error: error.message,
          data: leaveData, // Include input data for context
        });
      }
    }

    // Return the results array indicating success and failure
    res.status(207).json({
      message: 'Processed leave requests',
      results,
    });
  } catch (error) {
    console.error('Error in createLeave controller:', error.message);
    next(error);
  }
};


  
  
  const fetchLeave = async (req, res, next) => {
    try {
      const { hospital_id, unit_id } = req.query;
  
      // Validate that at least one of hospital_id or unit_id is provided
      if (!hospital_id || !unit_id) {
        return res.status(400).json({ message: ' Missing hospital_id, unit_id is required.' });
      }
  
      // Fetch the staff data based on hospital_id and unit_id
      const leaveData = await staffService.fetchLeave(hospital_id, unit_id);
  
      if (leaveData && leaveData.length > 0) {
        res.json(leaveData);
      } else {
        res.status(404).json({ message: 'Leave not found for the given hospital_id or unit_id' });
      }
    } catch (error) {
      next(error);
    }
  };
  

  const cancelLeave = async (req, res, next) => {
    try {
      const {
        employee_id,
        leave_start_date,
        leave_end_date,
      } = req.body;
  
      // Validate required fields
      if (
        !employee_id ||
        !leave_start_date ||
        !leave_end_date
      ) {
        return res
          .status(400)
          .json({ message: 'Missing required fields in the request' });
      }
  
      // Call the service to cancel the leave
      const result = await staffService.cancelLeave({
        employee_id,
        leave_start_date,
        leave_end_date,
      });
  
      if (!result) {
        return res.status(404).json({ message: 'Leave request not found' });
      }
  
      res.status(200).json({
        message: 'Leave request successfully cancelled',
        data: result,
      });
    } catch (error) {
      console.error('Error in cancelLeave controller:', error.message);
      next(error);
    }
  };
  const createRoster = async (req, res, next) => {
    try {
      let rosterData = req.body;
  
      if (!Array.isArray(rosterData)) {
        // Convert single object into an array for uniform handling
        rosterData = [rosterData];
      }
  
      const results = await staffService.createRoster(rosterData);
  
      return res.status(201).json({
        message: 'Roster creation completed',
        results,
      });
    } catch (error) {
      console.error('Error in createRoster controller:', error.message);
      next(error); // Pass the error to the centralized error handler
    }
  };
  
  
  
  const fetchRoster = async (req, res, next) => {
    try {
      const { hospital_id, unit_id } = req.query;
  
      // Validate that at least one of hospital_id or unit_id is provided
      if (!hospital_id || !unit_id) {
        return res.status(400).json({ message: ' Missing hospital_id, unit_id is required.' });
      }
  
      // Fetch the staff data based on hospital_id and unit_id
      const rosterData = await staffService.fetchRoster(hospital_id, unit_id);
  
      if (rosterData && rosterData.length > 0) {
        res.json(rosterData);
      } else {
        res.status(404).json({ message: 'Roster not found for the given hospital_id or unit_id' });
      }
    } catch (error) {
      next(error);
    }
  };
  
  const updateRoster = async (req, res, next) => {
    try {
      const rosterData = req.body;
  
      // Validate incoming request data
      if (!rosterData || !rosterData.employee_id || !rosterData.id) {
        return res.status(400).json({
          message: 'Invalid data: employee_id and id are required',
        });
      }
  
      // Call the service to update the roster
      const result = await staffService.updateRoster(rosterData);
  
      return res.status(200).json({
        message: 'Roster updated successfully',
        result,
      });
    } catch (error) {
      console.error('Error in updateRoster controller:', error.message);
      res.status(500).json({
        message: error.message,
        errors: null,
      });
    }
  };
  
  
  
  
  const cancelRoster = async (req, res, next) => {
    try {
      const { employee_id, start_date, end_date, shift } = req.body;
  
      // Validate required fields
      if (!employee_id || !start_date || !end_date || !shift) {
        return res.status(400).json({ message: 'Missing required fields in the request' });
      }
  
      // Call the service to cancel the roster
      const result = await staffService.cancelRoster({
        employee_id,
        start_date,
        end_date,
        shift,
      });
  
      if (!result) {
        return res.status(404).json({ message: 'Roster request not found' });
      }
  
      res.status(200).json({
        message: 'Roster request successfully cancelled',
        data: result,
      });
    } catch (error) {
      console.error('Error in cancelRoster controller:', error.message);
      next(error);
    }
  };
  
  const createAttendance = async (req, res, next) => {
    try {
        const attendanceDataArray = Array.isArray(req.body) ? req.body : [req.body]; // Ensure it's always an array

        // Validate each attendance record in the array
        const results = [];

        for (const attendanceData of attendanceDataArray) {
            const {
                hospital_id,
                unit_id,
                employee_id,
                employee_name,
                attendance_date,
                attendance_status,
                start_time,
                end_time,
            } = attendanceData;

            // Validate required fields
            if (
                !hospital_id ||
                !unit_id ||
                !employee_id ||
                !attendance_date ||
                !attendance_status ||
                !start_time ||
                !end_time
            ) {
                results.push({
                    status: 'failure',
                    message: 'Missing required fields',
                    data: attendanceData,
                });
                continue; // Skip to next record
            }

            // Check if start_time is before end_time
            if (new Date(start_time) >= new Date(end_time)) {
                results.push({
                    status: 'failure',
                    message: 'Start time must be earlier than end time',
                    data: attendanceData,
                });
                continue; // Skip to next record
            }

            // Call the service to create attendance and track the result
            const creationResult = await staffService.createAttendance(attendanceData);
            if (creationResult.status === 'success') {
                results.push({
                    status: 'success',
                    message: 'Attendance created successfully',
                    data: creationResult.data,
                });
            } else {
                results.push({
                    status: 'failure',
                    message: creationResult.message,
                    data: attendanceData,
                });
            }
        }

        // Return the results for all records
        return res.status(201).json({
            message: 'Attendance creation process completed',
            results: results,
        });
    } catch (error) {
        console.error('Error in createAttendance controller:', error.message);
        next(error); // Pass the error to the next middleware for centralized error handling
    }
};

const fetchAttendance = async (req, res, next) => {
  try {
    const { hospital_id, unit_id } = req.query;
    // Validate that at least one of hospital_id or unit_id is provided
    if (!hospital_id || !unit_id) {
      return res.status(400).json({ message: ' Missing hospital_id, unit_id is required.' });
    }

    // Fetch the staff data based on hospital_id and unit_id
    const attendanceData = await staffService.fetchAttendance(hospital_id, unit_id);

    if (attendanceData && attendanceData.length > 0) {
      res.json(attendanceData);
    } else {
      res.status(404).json({ message: 'Attendance not found for the given hospital_id or unit_id' });
    }
  } catch (error) {
    next(error);
  }
};












const updateAttendance = async (req, res, next) => {
  try {
    const attendanceData = req.body;

    // Validate incoming request data
    if (!attendanceData || !attendanceData.employee_id || !attendanceData.id) {
      return res.status(400).json({
        message: 'Invalid data: employee_id and id are required',
      });
    }

    // Call the service to update the roster
    const result = await staffService.updateAttendance(attendanceData);

    return res.status(200).json({
      message: 'Attendance updated successfully',
      result,
    });
  } catch (error) {
    console.error('Error in updateAttendance controller:', error.message);
    res.status(500).json({
      message: error.message,
      errors: null,
    });
  }
};





const cancelAttendance = async (req, res, next) => {
  try {
    const { employee_id, attendance_date, start_time, end_time } = req.body;

    // Validate required fields
    if (!employee_id || !attendance_date || !start_time || !end_time) {
      return res.status(400).json({ message: 'Missing required fields in the request' });
    }

    // Call the service to cancel the roster
    const result = await staffService.cancelAttendance({
      employee_id,
      attendance_date,
      start_time,
      end_time,
    });

    if (!result) {
      return res.status(404).json({ message: 'Attendance request not found' });
    }

    res.status(200).json({
      message: 'Attendance request successfully cancelled',
      data: result,
    });
  } catch (error) {
    console.error('Error in cancelAttendance controller:', error.message);
    next(error);
  }
};


const createHoliday = async (req, res) => {
  try {
    const { hospital_id, unit_id, event, start_date, end_date, description, status } = req.body;

    // Format dates to 'YYYY-MM-DD' for consistency
    // const formattedStartDate = new Date(start_date).toISOString().split('T')[0];
    // const formattedEndDate = new Date(end_date).toISOString().split('T')[0];

    const result = await staffService.createHoliday(
      hospital_id,
      unit_id,
      event,
      start_date,
      end_date,
      description,
      status
    );

    if (!result) {
      return res.status(409).json({ message: 'Holiday already exists.' });
    }

    res.status(201).json({ message: 'Holiday created successfully.', holiday: result });
  } catch (error) {
    console.error('Error creating holiday:', error);
    res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};


const fetchHoliday = async (req, res) => {
  try {
    const { hospital_id, unit_id } = req.query; // Assuming these values are passed as query parameters

    if (!hospital_id || !unit_id) {
      return res.status(400).json({ message: 'Both hospital_id and unit_id are required.' });
    }

    // Call the service to fetch holidays
    const holidays = await staffService.fetchHoliday(hospital_id, unit_id);

    if (holidays.length === 0) {
      return res.status(404).json({ message: 'No holidays found for the given hospital_id and unit_id.' });
    }

    // Respond with the holidays
    res.status(200).json({ holidays });
  } catch (error) {
    console.error('Error fetching holidays:', error);
    res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};

const updateHoliday = async (req, res, next) => {
  try {
    const holidayData = req.body;

    // Validate incoming request data
    if (!holidayData || !holidayData.id || !holidayData.hospital_id || !holidayData.unit_id) {
      return res.status(400).json({
        message: 'Invalid data: id are required',
      });
    }

    // Call the service to update the roster
    const result = await staffService.updateHoliday(holidayData);

    return res.status(200).json({
      message: 'Holiday updated successfully',
      result,
    });
  } catch (error) {
    console.error('Error in updateHoliday controller:', error.message);
    res.status(500).json({
      message: error.message,
      errors: null,
    });
  }
};

const deleteHolidayById = async (req, res, next) => {
  try {
    await staffService.deleteHolidayById(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

const deleteLeaveMasterById = async (req, res, next) => {
  try {
    await staffService.deleteLeaveMasterById(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

const deleteShiftMasterById = async (req, res, next) => {
  try {
    await staffService.deleteShiftMasterById(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

const cancelHoliday = async (req, res, next) => {
  try {
    const { id, event, hospital_id, unit_id } = req.body;

    // Check if employee_id is provided
    if (!id || !event || !hospital_id || !unit_id) {
      return res.status(400).json({ message: 'Fields are required' });
    }

    // Call the service to update is_active to false
    const updatedHoliday = await staffService.cancelHoliday(id, event, hospital_id, unit_id);

    if (!updatedHoliday) {
      return res.status(404).json({ message: 'Holiday not found' });
    }

    // Return the updated staff record
    res.status(200).json({
      message: 'Holiday cancelled successfully',
      staff: updatedHoliday,
    });
  } catch (error) {
    console.error('Error in cancelHoliday controller:', error.message);
    next(error);
  }
};
const createLeaveMaster = async (req, res) => {
  try {
    const { hospital_id, unit_id, role_id, designation_id, department_id, specialization_id, leave_type, from_date, to_date, no_of_days, description, status } = req.body;

    // Validate required fields
    if (!hospital_id || !unit_id || !role_id || !designation_id || !department_id || !specialization_id || !leave_type || !from_date || !to_date || !no_of_days) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    // Call the service to create the leave master entry
    const result = await staffService.createLeaveMaster(
      hospital_id,
      unit_id,
      role_id,
      designation_id,
      department_id,
      specialization_id,
      leave_type,
      from_date,
      to_date,
      no_of_days,
      description,
      status
    );

    if (!result) {
      return res.status(409).json({ message: 'Leave entry already exists.' });
    }

    // Respond with the created leave master entry
    res.status(201).json({ message: 'Leave entry created successfully.', leaveMaster: result });
  } catch (error) {
    console.error('Error creating leave master:', error);
    res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};
const fetchLeaveMaster = async (req, res) => {
  try {
    const { hospital_id, unit_id } = req.query;

    if (!hospital_id || !unit_id) {
      return res.status(400).json({ message: 'Hospital ID and Unit ID are required.' });
    }

    const leaveEntries = await staffService.fetchLeaveMaster(hospital_id, unit_id);

    if (!leaveEntries || leaveEntries.length === 0) {
      return res.status(404).json({ message: 'No leave records found for the given criteria.' });
    }

    res.status(200).json({ message: 'Leave records fetched successfully.', data: leaveEntries });
  } catch (error) {
    console.error('Error fetching leave records:', error);
    res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};




const updateLeaveMaster = async (req, res, next) => {
  try {
    const leavemasterData = req.body;

    // Validate incoming request data
    if (!leavemasterData || !leavemasterData.id || !leavemasterData.hospital_id || !leavemasterData.unit_id) {
      return res.status(400).json({
        message: 'Invalid data: id are required',
      });
    }

    // Call the service to update the roster
    const result = await staffService.updateLeaveMaster(leavemasterData);

    return res.status(200).json({
      message: 'Leave master updated successfully',
      result,
    });
  } catch (error) {
    console.error('Error in updateLeaveMaster controller:', error.message);
    res.status(500).json({
      message: error.message,
      errors: null,
    });
  }
};
const cancelLeaveMaster = async (req, res, next) => {
  try {
    const { id, leave_type, hospital_id, unit_id } = req.body;

    // Check if employee_id is provided
    if (!id || !leave_type || !hospital_id || !unit_id) {
      return res.status(400).json({ message: 'Fields are required' });
    }

    // Call the service to update is_active to false
    const updatedLeaveMaster = await staffService.cancelLeaveMaster(id, leave_type, hospital_id, unit_id);

    if (!updatedLeaveMaster) {
      return res.status(404).json({ message: 'Leave master not found' });
    }

    // Return the updated staff record
    res.status(200).json({
      message: 'Leave master cancelled successfully',
      staff: updatedLeaveMaster,
    });
  } catch (error) {
    console.error('Error in cancelLeaveMaster controller:', error.message);
    next(error);
  }
};
const createShiftMaster = async (req, res) => {
  try {
    // Extract parameters from the request body
    const {
      hospital_id,
      unit_id,
      role_id,
      designation_id,
      department_id,
      specialization_id,
      from_date,
      to_date,
      shift,
      start_time,
      end_time,
      eligible_for_overtime,
      max_shift_allowed,
      max_role_allowed,
      description,
      status,
    } = req.body;

    // Prepare the shift data object
    const shiftData = {
      hospital_id,
      unit_id,
      role_id,
      designation_id,
      department_id,
      specialization_id,
      from_date,
      to_date,
      shift,
      start_time,
      end_time,
      eligible_for_overtime,
      max_shift_allowed,
      max_role_allowed,
      description,
      status,
    };

    // Call the service to create the shift
    const result = await staffService.createShiftMaster(shiftData);

    if (result.exists) {
      return res.status(409).json({
        message: 'Shift already exists',
        data: result.data,
      });
    }

    // Return the created shift data
    res.status(201).json({
      message: 'Shift created successfully',
      data: result.data,
    });
  } catch (error) {
    console.error('Error creating shift:', error.message);
    res.status(500).json({
      message: 'Failed to create shift',
      error: error.message,
    });
  }
};






const fetchShiftMaster = async (req, res) => {
  try {
    const { hospital_id, unit_id, id } = req.query;

    const filters = {
      hospital_id,
      unit_id,
      ...(id && { id: parseInt(id) }) // Ensure correct type
    };

    const shiftEntries = await staffService.fetchShiftMaster(filters);

    if (!shiftEntries || shiftEntries.length === 0) {
      return res.status(404).json({ message: 'No shift records found for the given criteria.' });
    }

    res.status(200).json({ message: 'Shift records fetched successfully.', data: shiftEntries });
  } catch (error) {
    console.error('Error fetching shift records:', error);
    res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};

const updateShiftMaster = async (req, res, next) => {
  try {
    const shiftmasterData = req.body;

    // Validate incoming request data
    if (!shiftmasterData || !shiftmasterData.id || !shiftmasterData.hospital_id || !shiftmasterData.unit_id) {
      return res.status(400).json({
        message: 'Invalid data: id are required',
      });
    }

    // Call the service to update the roster
    const result = await staffService.updateShiftMaster(shiftmasterData);

    return res.status(200).json({
      message: 'Shift master updated successfully',
      result,
    });
  } catch (error) {
    console.error('Error in updateShiftMaster controller:', error.message);
    res.status(500).json({
      message: error.message,
      errors: null,
    });
  }
};
const cancelShiftMaster = async (req, res, next) => {
  try {
    const { id, hospital_id, unit_id } = req.body;

    // Check if employee_id is provided
    if (!id || !hospital_id || !unit_id) {
      return res.status(400).json({ message: 'Fields are required' });
    }

    // Call the service to update is_active to false
    const updatedShiftmaster = await staffService.cancelShiftMaster(id, hospital_id, unit_id);

    if (!updatedShiftmaster) {
      return res.status(404).json({ message: 'Shift master not found' });
    }

    // Return the updated staff record
    res.status(200).json({
      message: 'Shift master cancelled successfully',
      staff: updatedShiftmaster,
    });
  } catch (error) {
    console.error('Error in cancelShiftMaster controller:', error.message);
    next(error);
  }
};

const getStaffById = async (req, res, next) => {
  try {
    const { id } = req.query;

    // Validate that at least one of hospital_id or unit_id is provided
    if (!id) {
      return res.status(400).json({ status: false, message: 'id is required.' });
    }

    // Fetch the staff data based on hospital_id and unit_id
    const staffData = await staffService.getStaffById(id);

    if (staffData) {
      res.json({ status: true, data: staffData });
    } else {
      res.status(404).json({ status: false, message: 'Staff not found with the given id' });
    }
  } catch (error) {
    next(error);
  }
};
const getStaffByDepartmentId = async (req, res, next) => {
  try {
    const { department_id } = req.query;

    // Validate that at least one of hospital_id or unit_id is provided
    if (!department_id) {
      return res.status(400).json({ status: false, message: 'department_id is required.' });
    }

    // Fetch the staff data based on hospital_id and unit_id
    const staffData = await staffService.getStaffByDepartmentId(department_id);

    if (staffData) {
      res.json({ status: true, data: staffData });
    } else {
      res.status(404).json({ status: false, message: 'Staff not found with the given department_id' });
    }
  } catch (error) {
    next(error);
  }
};
module.exports = { deleteHolidayById, createStaff, fetchStaff, updateStaff, cancelStaff, createLeave, fetchLeave, createRoster, fetchRoster, createAttendance, fetchAttendance, cancelLeave, cancelRoster, updateRoster, cancelAttendance, createHoliday, fetchHoliday, createLeaveMaster, fetchLeaveMaster, createShiftMaster, fetchShiftMaster, updateAttendance, updateHoliday, cancelHoliday, updateLeaveMaster, cancelLeaveMaster, updateShiftMaster, cancelShiftMaster, deleteShiftMasterById, deleteLeaveMasterById, getStaffById, getStaffByDepartmentId };
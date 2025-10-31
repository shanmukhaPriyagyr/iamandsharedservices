const staffRepository = require('../repositories/staffRepository');

const createStaff = async (staffData) => {
  try {
    // Call the repository to create a staff record
    const newStaff = await staffRepository.createStaff(staffData);
    return newStaff;
  } catch (error) {
    console.error('Error in createStaff service:', error.message);
    throw error;
  }
};




const fetchStaff = async (hospitalId, unitId) => {
  return await staffRepository.fetchStaff(hospitalId, unitId);
};



const updateStaff = async (employee_id, staffData) => {
  try {
    // Call the repository to update the staff record
    const updatedStaff = await staffRepository.updateStaff(employee_id, staffData);
    return updatedStaff;
  } catch (error) {
    console.error('Error in updateStaff service:', error.message);
    throw error;
  }
};

const cancelStaff = async (employee_id) => {
  try {
    // Call the repository to update the staff record
    const updatedStaff = await staffRepository.cancelStaff(employee_id);
    return updatedStaff;
  } catch (error) {
    console.error('Error in cancelStaff service:', error.message);
    throw error;
  }
};
const createLeave = async (leaveData) => {
  try {
    const newLeave = await staffRepository.createLeave(leaveData); // Delegate to repository
    return newLeave;
  } catch (error) {
    console.error('Error in createLeave service:', error.message);
    throw error; // Let the controller handle the error
  }
};


  const fetchLeave = async (hospitalId, unitId) => {
    return await staffRepository.fetchLeave(hospitalId, unitId);
  };
  const cancelLeave = async (criteria) => {
    try {
      // Call the repository to cancel the leave
      const updatedLeave = await staffRepository.cancelLeave(criteria);
  
      if (!updatedLeave) {
        throw new Error('Leave request not found');
      }
  
      return updatedLeave;
    } catch (error) {
      console.error('Error in cancelLeave service:', error.message);
      throw error;
    }
  };
  const createRoster = async (rosterDataArray) => {
    const results = {
      success: [],
      failure: [],
    };
  
    for (const rosterData of rosterDataArray) {
      try {
        const newRoster = await staffRepository.createRoster(rosterData);
        results.success.push({ data: newRoster });
      } catch (error) {
        results.failure.push({
          data: rosterData,
          error: error.message,
        });
      }
    }
  
    return results;
  };
  
  

  const fetchRoster = async (hospitalId, unitId) => {
    return await staffRepository.fetchRoster(hospitalId, unitId);
  };
  const createAttendance = async (attendanceData) => {
    try {
        // Call the repository to create the attendance
        const newAttendance = await staffRepository.createAttendance(attendanceData);

        // Return success with the created attendance data
        return {
            status: 'success',
            message: 'Attendance created successfully',
            data: newAttendance,
        };
    } catch (error) {
        console.error('Error in createAttendance service:', error.message);

        // Return failure with the error message
        return {
            status: 'failure',
            message: error.message,
            data: attendanceData,
        };
    }
};




const updateRoster = async (rosterData) => {
  try {
    // Call repository to handle the update
    return await staffRepository.updateRoster(rosterData);
  } catch (error) {
    console.error('Error in updateRoster service:', error.message);
    throw error;
  }
};

const cancelRoster = async (criteria) => {
  try {
    // Call the repository to cancel the roster
    const updatedRoster = await staffRepository.cancelRoster(criteria);

    if (!updatedRoster) {
      throw new Error('Roster request not found');
    }

    return updatedRoster;
  } catch (error) {
    console.error('Error in cancelRoster service:', error.message);
    throw error;
  }
};






const fetchAttendance = async (hospitalId, unitId) => {
  return await staffRepository.fetchAttendance(hospitalId, unitId);
};
const cancelAttendance = async (criteria) => {
  try {
    // Call the repository to cancel the roster
    const updatedAttendance = await staffRepository.cancelAttendance(criteria);

    if (!updatedAttendance) {
      throw new Error('Attendance request not found');
    }

    return updatedAttendance;
  } catch (error) {
    console.error('Error in cancelAttendance service:', error.message);
    throw error;
  }
};
const updateAttendance = async (attendanceData) => {
  try {
    // Call repository to handle the update
    return await staffRepository.updateAttendance(attendanceData);
  } catch (error) {
    console.error('Error in updateAttendance service:', error.message);
    throw error;
  }
};
const createHoliday = async (hospital_id, unit_id, event, start_date, end_date, description, status) => {
  // Debugging: Log parameters passed to the repository
  console.log('Service Parameters:', { hospital_id, unit_id, event, start_date, end_date, description, status });

  const holiday = await staffRepository.createHoliday(hospital_id, unit_id, event, start_date, end_date, description, status);
  return holiday;
};

const fetchHoliday = async (hospital_id, unit_id) => {
  try {
    // Call the repository to fetch holidays
    const holidays = await staffRepository.fetchHoliday(hospital_id, unit_id);
    return holidays; // Return the list of holidays
  } catch (error) {
    console.error('Error in fetchHoliday service:', error.message);
    throw error; // Rethrow the error to be handled by the controller
  }
};






const updateHoliday = async (holidayData) => {
  try {
    // Call repository to handle the update
    return await staffRepository.updateHoliday(holidayData);
  } catch (error) {
    console.error('Error in updateHoliday service:', error.message);
    throw error;
  }
};

const deleteHolidayById = async (id) => {
  return await staffRepository.deleteHolidayById(id);
};

const deleteLeaveMasterById = async (id) => {
  return await staffRepository.deleteLeaveMasterById(id);
};

const deleteShiftMasterById = async (id) => {
  return await staffRepository.deleteShiftMasterById(id);
};

const cancelHoliday = async (id, event, hospital_id, unit_id) => {
  try {
    // Call the repository to update the staff record
    const updatedHoliday = await staffRepository.cancelHoliday(id, event, hospital_id, unit_id);
    return updatedHoliday;
  } catch (error) {
    console.error('Error in cancelHoliday service:', error.message);
    throw error;
  }
};
const createLeaveMaster = async (hospital_id, unit_id, role_id, designation_id, department_id, specialization_id, leave_type, from_date, to_date, no_of_days, description, status) => {
  try {
    // Call repository to create the leave master entry
    const newLeaveMaster = await staffRepository.createLeaveMaster(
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
    
    return newLeaveMaster;
  } catch (error) {
    console.error('Error in createLeaveMaster service:', error.message);
    throw error; // Rethrow error to be handled by the controller
  }
};
const fetchLeaveMaster = async (hospital_id, unit_id) => {
  if (!hospital_id || !unit_id) {
    throw new Error('Hospital ID and Unit ID are required.');
  }

  const leaveEntries = await staffRepository.fetchLeaveMaster(hospital_id, unit_id);
  return leaveEntries;
};

const updateLeaveMaster = async (leavemasterData) => {
  try {
    // Call repository to handle the update
    return await staffRepository.updateLeaveMaster(leavemasterData);
  } catch (error) {
    console.error('Error in updateLeaveMaster service:', error.message);
    throw error;
  }
};

const cancelLeaveMaster = async (id, leave_type, hospital_id, unit_id) => {
  try {
    // Call the repository to update the staff record
    const updatedLeaveMaster = await staffRepository.cancelLeaveMaster(id, leave_type, hospital_id, unit_id);
    return updatedLeaveMaster;
  } catch (error) {
    console.error('Error in cancelLeaveMaster service:', error.message);
    throw error;
  }
};
const createShiftMaster = async (shiftData) => {
  // Validate input data if needed (example validation)
  if (!shiftData.hospital_id || !shiftData.unit_id || !shiftData.role_id) {
    throw new Error('Required parameters (hospital_id, unit_id, role_id) are missing');
  }

  // Call the repository function to create the shift
  const shift = await staffRepository.createShiftMaster(shiftData);
  return shift;
};
const fetchShiftMaster = async (filters) => {
  // if (!hospital_id || !unit_id) {
  //   throw new Error('Hospital ID and Unit ID are required.');
  // }

  const shiftEntries = await staffRepository.fetchShiftMaster(filters);
  return shiftEntries;
};

const updateShiftMaster = async (shiftmasterData) => {
  try {
    // Call repository to handle the update
    return await staffRepository.updateShiftMaster(shiftmasterData);
  } catch (error) {
    console.error('Error in updateShiftMaster service:', error.message);
    throw error;
  }
};

const cancelShiftMaster = async (id, hospital_id, unit_id) => {
  try {
    // Call the repository to update the staff record
    const updatedShiftmaster = await staffRepository.cancelShiftMaster(id, hospital_id, unit_id);
    return updatedShiftmaster;
  } catch (error) {
    console.error('Error in cancelShiftMaster service:', error.message);
    throw error;
  }
};

const getStaffById = async (id) => {
  try {
    // Call the repository to update the staff record
    const updatedShiftmaster = await staffRepository.getStaffById(id);
    return updatedShiftmaster;
  } catch (error) {
    console.error('Error in cancelShiftMaster service:', error.message);
    throw error;
  }
};
const getStaffByDepartmentId = async (department_id) => {
  try {
    // Call the repository to update the staff record
    const updatedShiftmaster = await staffRepository.getStaffByDepartmentId(department_id);
    return updatedShiftmaster;
  } catch (error) {
    console.error('Error in cancelShiftMaster service:', error.message);
    throw error;
  }
};
module.exports = { deleteHolidayById, createStaff, fetchStaff, updateStaff, cancelStaff, createLeave, fetchLeave, createRoster, fetchRoster, createAttendance, fetchAttendance, cancelLeave, cancelRoster, updateRoster, cancelAttendance, createHoliday, fetchHoliday, createLeaveMaster, fetchLeaveMaster, createShiftMaster, fetchShiftMaster, updateAttendance, updateHoliday, cancelHoliday, updateLeaveMaster, cancelLeaveMaster, updateShiftMaster, cancelShiftMaster, deleteShiftMasterById, deleteLeaveMasterById, getStaffById, getStaffByDepartmentId };
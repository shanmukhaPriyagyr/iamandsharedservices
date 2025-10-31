const { default: axios } = require('axios');
const db = require('../models');
const { Op } = require('sequelize');
require('dotenv').config();
const Staff = db.Staff;
const Role = db.Role;
const StaffDesignation = db.StaffDesignation;
const Department = db.Department;
const Hospital = db.Hospital;
const HospitalLocation = db.HospitalLocation;



const LeaveList = db.LeaveList;
const RosterList = db.RosterList;
const AttendanceList = db.AttendanceList;


const Specialization = db.Specialization;
const HolidayList = db.HolidayList;

const LeaveMaster = db.LeaveMaster;


const ShiftMaster = db.ShiftMaster;

const createStaff = async (staffData) => {
  try {
    // Check if an employee with the same phone or email already exists
    const existingEmployee = await Staff.findOne({
      where: {
        [Op.or]: [
          { phone: staffData.phone },
          { email: staffData.email }
        ]
      }
    });

    if (existingEmployee) {
      throw new Error('Employee already exists with the same phone or email');
    }

    // Get current staff count for that hospital
    const count = await Staff.count({
      where: { hospital_id: staffData.hospital_id }
    });

    // Prepare data for license check API
    const data = {
      hospitalId: staffData.hospital_id,
      currentStaffCount: count
    };

    // Call license API
    const response = await axios.post(
      `${process.env.LICENSE_ENDPOINT}/users/api/check-staff-limit`,
      data,
      { headers: { 'Content-Type': 'application/json' } }
    );
    // If license validation failed
    if (!response.data.success) {
      throw new Error(response.data.message || 'License limit exceeded.');
    }

    // Generate next employee ID
    const lastStaff = await Staff.findOne({
      order: [['id', 'DESC']]
    });

    let nextEmployeeId = 'EMP001';
    if (lastStaff && lastStaff.employee_id) {
      const lastIdNumber = parseInt(lastStaff.employee_id.replace('EMP', ''), 10);
      nextEmployeeId = `EMP${String(lastIdNumber + 1).padStart(3, '0')}`;
    }

    // Create staff
    const newStaff = await Staff.create({
      ...staffData,
      employee_id: nextEmployeeId
    });

    // Return newly created staff with associations
    return await Staff.findOne({
      where: { id: newStaff.id },
      include: [
        { model: Role, as: 'role', attributes: ['id', 'roleName'] },
        { model: StaffDesignation, as: 'staffdesignations', attributes: ['id', 'designation'] },
        { model: Department, as: 'department', attributes: ['id', 'name'] },
        { model: Specialization, as: 'specialization', attributes: ['id', 'specialization_name'] },
      ],
    });

  } catch (error) {
    if (error.response) {
      throw new Error(`createStaff failed with status ${error.response.status}: ${JSON.parse(error.response.data.error)}`);
    } else if (error.request) {
      throw new Error('No response received from server while trying to create staff.');
    } else {
      throw new Error(`Unexpected error: ${error.message}`);
    }
  }
};



const fetchStaff = async (hospitalId, unitId) => {
  try {
    const staffData = await Staff.findAll({
      where: {
        ...(hospitalId && { hospital_id: hospitalId }),  // Filter by hospital_id if provided
        ...(unitId && { unit_id: unitId })  // Filter by unit_id if provided
      },
      include: [
        {
          model: Role,
          as: 'role',
          attributes: ['id', 'roleName', 'is_doctor', 'is_nurse']
        },
        {
          model: Department,
          as: 'department',
          attributes: ['id', 'name']
        },
        {
          model: Hospital,
          as: 'hospital',
          attributes: ['id', 'name']
        },
        {
          model: HospitalLocation,
          as: 'hospitalLocation',
          attributes: ['id', 'address']
        },
        {
          model: StaffDesignation,
          as: 'staffdesignations',
          attributes: ['id', 'designation']
        },
        {
          model: Specialization,
          as: 'specialization',
          attributes: ['id', 'specialization_name']
        }
      ]
    });

    return staffData; // Return the filtered staff data
  } catch (error) {
    console.error('Error fetching staff data:', error.message);
    throw error;  // Rethrow error to be handled in the service/controller
  }
};



const updateStaff = async (employee_id, staffData) => {
  try {
    // Find the staff member by employee_id
    const staff = await Staff.findOne({
      where: { employee_id },
    });

    if (!staff) {
      throw new Error('Staff not found');
    }

    // Update the staff record with new data
    await staff.update(staffData);

    // Return the updated staff record with associated data
    const updatedStaff = await Staff.findOne({
      where: { id: staff.id },
      include: [
        { model: Role, as: 'role', attributes: ['id', 'roleName'] },
        { model: StaffDesignation, as: 'staffdesignations', attributes: ['id', 'designation'] },
        { model: Department, as: 'department', attributes: ['id', 'name'] },
        { model: Specialization, as: 'specialization', attributes: ['id', 'specialization_name'] },
      ],
    });

    return updatedStaff;
  } catch (error) {
    console.error('Error in updateStaff repository:', error.message);
    throw error;
  }
};

const cancelStaff = async (employee_id) => {
  try {
    // Find the staff member by employee_id
    const staff = await Staff.findOne({
      where: { employee_id },
    });

    if (!staff) {
      // If the staff is not found, throw an error
      throw new Error('Staff not found');
    }

    // Update the staff's is_active field to false
    staff.is_active = false;
    await staff.save();

    // Return the updated staff record
    return staff;
  } catch (error) {
    console.error('Error in cancelStaff repository:', error.message);
    throw error; // Rethrow error to be caught in the service layer
  }
};


const createLeave = async (leaveData) => {
  try {
    // Ensure the employee exists
    const employeeExists = await Staff.findOne({
      where: { employee_id: leaveData.employee_id },
    });

    if (!employeeExists) {
      throw new Error('Employee not found');
    }

    // Check for overlapping leave (Exact match, overlap, enclosing range)
    const existingLeave = await LeaveList.findOne({
      where: {
        employee_id: leaveData.employee_id,
        [Op.or]: [
          {
            leave_start_date: leaveData.leave_start_date,
            leave_end_date: leaveData.leave_end_date,
          },
          {
            leave_start_date: {
              [Op.lte]: leaveData.leave_end_date,
            },
            leave_end_date: {
              [Op.gte]: leaveData.leave_start_date,
            },
          },
          {
            leave_start_date: {
              [Op.lte]: leaveData.leave_start_date,
            },
            leave_end_date: {
              [Op.gte]: leaveData.leave_end_date,
            },
          },
        ],
      },
    });

    if (existingLeave) {
      throw new Error('Overlapping leave request already exists for the given employee_id');
    }

    // Create the new leave entry
    const newLeave = await LeaveList.create({
      ...leaveData,
    });
    return newLeave;
  } catch (error) {
    console.error('Error in createLeave repository:', error.message);
    throw error;
  }
};

const fetchLeave = async (hospitalId, unitId) => {
  try {
    const leaveData = await LeaveList.findAll({
      where: {
        hospital_id: hospitalId,
        unit_id: unitId
      },
    });

    return leaveData; // Return the filtered staff data
  } catch (error) {
    console.error('Error fetching leave data:', error.message);
    throw error;  // Rethrow error to be handled in the service/controller
  }
};
const cancelLeave = async (criteria) => {
  try {
    // Adjust the criteria to handle date precision if necessary
    const leaveRequest = await LeaveList.findOne({
      where: {
        employee_id: criteria.employee_id,
        leave_start_date: {
          [Op.eq]: new Date(criteria.leave_start_date), // Ensures date matches with time
        },
        leave_end_date: {
          [Op.eq]: new Date(criteria.leave_end_date), // Ensures date matches with time
        },
      },
    });

    if (!leaveRequest) {
      return null; // Leave request not found
    }

    // Update the approval_status to 'Cancelled'
    leaveRequest.approval_status = 'Cancelled';
    await leaveRequest.save();

    return leaveRequest;
  } catch (error) {
    console.error('Error in cancelLeave repository:', error.message);
    throw error;
  }
};



// const createRoster = async (rosterData) => {
//   try {
//     // Ensure the employee exists
//     const employeeExists = await Staff.findOne({
//       where: { employee_id: rosterData.employee_id },
//     });

//     if (!employeeExists) {
//       throw new Error('Employee not found');
//     }

//     // Check for overlapping leave (Exact match, overlap, enclosing range)
//     const existingRoster = await RosterList.findOne({
//       where: {
//         employee_id: rosterData.employee_id,
//         [Op.or]: [
//           // Case 1: Exact match of start and end dates
//           {
//             start_date: rosterData.start_date,
//             end_date: rosterData.end_date,
//           },
//           // Case 2: Overlap at the start of the new leave (existing leave starts before and ends after the requested leave's range)
//           {
//             start_date: {
//               [Op.lte]: rosterData.end_date,  // Requested start is before existing end
//             },
//             end_date: {
//               [Op.gte]: rosterData.start_date, // Requested end is after existing start
//             },
//           },
//           // Case 3: Enclosing range (new leave completely encloses an existing leave)
//           {
//             start_date: {
//               [Op.lte]: rosterData.start_date, // Requested start is after or equal to existing start
//             },
//             end_date: {
//               [Op.gte]: rosterData.end_date,   // Requested end is before or equal to existing end
//             },
//           },
//         ],
//       },
//     });

//     // If overlapping leave exists, throw an error
//     if (existingRoster) {
//       throw new Error('Overlapping roster request already exists for the given employee_id');
//     }

//     // Create the new leave entry
//     const newRoster = await RosterList.create({
//       ...rosterData,
//     });

//     return newRoster;
//   } catch (error) {
//     console.error('Error in createRoster repository:', error.message);
//     throw error;
//   }
// };

const createRoster = async (rosterData) => {
  try {
    const {
      employee_id,
      start_date,
      end_date,
      shift,
    } = rosterData;

    // Ensure the employee exists
    const employeeExists = await Staff.findOne({
      where: { employee_id },
    });

    if (!employeeExists) {
      throw new Error('Employee not found');
    }

    // Check for overlapping rosters
    const existingRoster = await RosterList.findOne({
      where: {
        employee_id,
        [Op.or]: [
          {
            start_date: start_date,
            end_date: end_date,
            shift: shift,
          },
          {
            start_date: { [Op.lte]: end_date },
            end_date: { [Op.gte]: start_date },
            shift: shift,
          },
        ],
      },
    });

    if (existingRoster) {
      throw new Error('Overlapping roster request already exists for the given employee_id, date range, and shift');
    }

    // Create the new roster entry
    const newRoster = await RosterList.create({ ...rosterData });
    return newRoster;
  } catch (error) {
    console.error('Error in createRoster repository:', error.message);
    throw error;
  }
};

const fetchRoster = async (hospitalId, unitId) => {
  try {
    const rosterData = await RosterList.findAll({
      where: {
        hospital_id: hospitalId,
        unit_id: unitId
      },
    });

    return rosterData; // Return the filtered staff data
  } catch (error) {
    console.error('Error fetching roster data:', error.message);
    throw error;  // Rethrow error to be handled in the service/controller
  }
};


const updateRoster = async (rosterData) => {
  try {
    const {
      employee_id,
      hospital_id,
      unit_id,
      id,
      ...fieldsToUpdate
    } = rosterData;

    console.log('Searching for roster with the following parameters:', {
      employee_id,
      hospital_id,
      unit_id,
      id,
    });

    // Find the roster by hospital_id, unit_id, employee_id, and id
    const rosterToUpdate = await RosterList.findOne({
      where: {
        employee_id,
        hospital_id,
        unit_id,
        id, // Search by ID
      },
    });

    if (!rosterToUpdate) {
      throw new Error('Roster not found for the given employee_id, hospital_id, unit_id, and id');
    }

    console.log('Fields to update:', fieldsToUpdate);

    // Update the roster with all fields provided
    await rosterToUpdate.update({
      ...fieldsToUpdate, // Include any additional fields to be updated
    });

    return rosterToUpdate;
  } catch (error) {
    console.error('Error in updateRoster repository:', error.message);
    throw error;
  }
};







const cancelRoster = async (criteria) => {
  try {
    const rosterRequest = await RosterList.findOne({
      where: {
        employee_id: criteria.employee_id,
        start_date: { [Op.eq]: new Date(criteria.start_date) },
        end_date: { [Op.eq]: new Date(criteria.end_date) },
        shift: criteria.shift,
      },
    });

    if (!rosterRequest) {
      return null;
    }

    rosterRequest.status = 'Cancelled';
    await rosterRequest.save();

    return rosterRequest;
  } catch (error) {
    console.error('Error in cancelRoster repository:', error.message);
    throw error;
  }
};







const createAttendance = async (attendanceData) => {
  try {
    const { employee_id, attendance_date, start_time, end_time } = attendanceData;

    console.log('Validating attendance:', { employee_id, attendance_date, start_time, end_time });

    // Ensure the employee exists
    const employeeExists = await Staff.findOne({ where: { employee_id } });
    if (!employeeExists) {
      throw new Error('Employee not found');
    }

    // Check for overlapping attendance records
    const existingAttendance = await AttendanceList.findOne({
      where: {
        employee_id,
        attendance_date, // Check for the same date
        [Op.and]: [
          { start_time: { [Op.lt]: end_time } }, // New start_time < existing end_time
          { end_time: { [Op.gt]: start_time } }, // New end_time > existing start_time
        ],
      },
      logging: console.log, // Log the SQL query for debugging
    });

    console.log('Existing attendance check result:', existingAttendance);

    if (existingAttendance) {
      throw new Error('Attendance already exists for the given employee, date, and time range');
    }

    // Create the new attendance entry
    const newAttendance = await AttendanceList.create(attendanceData);
    return newAttendance;
  } catch (error) {
    console.error('Error in createAttendance repository:', error.message);
    throw error; // Throwing the error to be caught by the service
  }
};
const fetchAttendance = async (hospitalId, unitId) => {
  try {
    const attendanceData = await AttendanceList.findAll({
      where: {
        hospital_id: hospitalId,
        unit_id: unitId
      },
    });

    return attendanceData; // Return the filtered staff data
  } catch (error) {
    console.error('Error fetching attendance data:', error.message);
    throw error;  // Rethrow error to be handled in the service/controller
  }
};


const updateAttendance = async (attendanceData) => {
  try {
    const {
      employee_id,
      hospital_id,
      unit_id,
      id,
      ...fieldsToUpdate
    } = attendanceData;

    console.log('Searching for attendance with the following parameters:', {
      employee_id,
      hospital_id,
      unit_id,
      id,
    });

    // Find the roster by hospital_id, unit_id, employee_id, and id
    const attendanceToUpdate = await AttendanceList.findOne({
      where: {
        employee_id,
        hospital_id,
        unit_id,
        id, // Search by ID
      },
    });

    if (!attendanceToUpdate) {
      throw new Error('Attendance not found for the given employee_id, hospital_id, unit_id, and id');
    }

    console.log('Fields to update:', fieldsToUpdate);

    // Update the roster with all fields provided
    await attendanceToUpdate.update({
      ...fieldsToUpdate, // Include any additional fields to be updated
    });

    return attendanceToUpdate;
  } catch (error) {
    console.error('Error in updateAttendance repository:', error.message);
    throw error;
  }
};
const cancelAttendance = async (criteria) => {
  try {
    const attendanceRequest = await AttendanceList.findOne({
      where: {
        employee_id: criteria.employee_id,
        attendance_date: { [Op.eq]: new Date(criteria.attendance_date) },
        start_time: criteria.start_time,
        end_time: criteria.end_time,
      },
    });

    if (!attendanceRequest) {
      return null;
    }

    attendanceRequest.attendance_status = 'Cancelled';
    await attendanceRequest.save();

    return attendanceRequest;
  } catch (error) {
    console.error('Error in cancelAttendance repository:', error.message);
    throw error;
  }
};




const createHoliday = async (hospital_id, unit_id, event, start_date, end_date, description, status) => {
  try {
    console.log('Input Parameters:', { hospital_id, unit_id, event, start_date, end_date });

    // Format dates to 'YYYY-MM-DD'
    const formattedStartDate = new Date(start_date).toISOString().split('.')[0].replace('T', ' '); // '2024-12-04 00:00:00'
    const formattedEndDate = new Date(end_date).toISOString().split('.')[0].replace('T', ' ');     // '2024-12-04 00:00:00'


    console.log('Formatted Dates:', { formattedStartDate, formattedEndDate });

    // Query for an exact match
    const existingHoliday = await HolidayList.findOne({
      where: {
        hospital_id,
        unit_id,
        event,
        start_date: { [Op.eq]: formattedStartDate },
        end_date: { [Op.eq]: formattedEndDate },
      },
    });


    console.log('Existing Holiday Query Result:', existingHoliday);

    if (existingHoliday) {
      throw new Error('An exact holiday already exists for the given hospital_id, unit_id, event, start_date, and end_date');
    }

    // Create the new holiday
    const newHoliday = await HolidayList.create({
      hospital_id,
      unit_id,
      event,
      start_date,
      end_date,
      description,
      status,
    });

    return newHoliday;
  } catch (error) {
    console.error('Error in createHoliday repository:', error.message);
    throw error;
  }
};





const fetchHoliday = async (hospital_id, unit_id) => {
  try {
    // Ensure the required parameters are provided
    if (!hospital_id || !unit_id) {
      throw new Error('Missing required parameters: hospital_id or unit_id');
    }

    // Fetch holidays based on hospital_id and unit_id
    const holidays = await HolidayList.findAll({
      where: {
        hospital_id,
        unit_id,
      },
    });

    // If no holidays are found, return an empty array
    if (holidays.length === 0) {
      return [];
    }

    return holidays; // Return the list of holidays
  } catch (error) {
    console.error('Error in fetchHoliday repository:', error.message);
    throw error; // Rethrow the error for the service/controller to handle
  }
};
const updateHoliday = async (holidayData) => {
  try {
    const {
      hospital_id,
      unit_id,
      id,
      ...fieldsToUpdate
    } = holidayData;

    console.log('Searching for holiday with the following parameters:', {
      hospital_id,
      unit_id,
      id,
    });

    // Find the roster by hospital_id, unit_id, employee_id, and id
    const holidayToUpdate = await HolidayList.findOne({
      where: {
        hospital_id,
        unit_id,
        id, // Search by ID
      },
    });

    if (!holidayToUpdate) {
      throw new Error('Holiday not found for the given event, hospital_id, unit_id, and id');
    }

    console.log('Fields to update:', fieldsToUpdate);

    // Update the roster with all fields provided
    await holidayToUpdate.update({
      ...fieldsToUpdate, // Include any additional fields to be updated
    });

    return holidayToUpdate;
  } catch (error) {
    console.error('Error in updateHoliday repository:', error.message);
    throw error;
  }
};

const deleteHolidayById = async (id) => {
  try {
    console.log('Searching for holiday to delete with the following ID:', id);

    // Find the holiday by ID
    const holidayToDelete = await HolidayList.findByPk(id);

    if (!holidayToDelete) {
      throw new Error('Holiday not found for the given ID');
    }

    console.log('Deleting holiday:', holidayToDelete);

    // Delete the holiday
    await holidayToDelete.destroy();

    return { message: 'Holiday successfully deleted', holiday: holidayToDelete };
  } catch (error) {
    console.error('Error in deleteHolidayById repository:', error.message);
    throw error;
  }
};


const cancelHoliday = async (id, event, hospital_id, unit_id) => {
  try {
    // Find the staff member by employee_id
    const holiday = await HolidayList.findOne({
      where: {
        id,
        event,
        hospital_id,
        unit_id
      },
    });

    if (!holiday) {
      // If the staff is not found, throw an error
      throw new Error('Holiday not found');
    }
    holiday.status = 'Cancelled';
    await holiday.save();

    return holiday;
  } catch (error) {
    console.error('Error in cancelStaff repository:', error.message);
    throw error; // Rethrow error to be caught in the service layer
  }
};
const createLeaveMaster = async (hospital_id, unit_id, role_id, designation_id, department_id, specialization_id, leave_type, from_date, to_date, no_of_days, description, status) => {
  try {
    // Debugging: Log the input parameters
    console.log('Repository Parameters:', {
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
      status,
    });

    // Check for existing leave entry with the same criteria
    const existingLeave = await LeaveMaster.findOne({
      where: {
        hospital_id,
        unit_id,
        role_id,
        designation_id,
        department_id,
        specialization_id,
        leave_type,
        from_date,
        to_date,
      },
    });

    // If an existing leave is found, return null or throw an error
    if (existingLeave) {
      throw new Error('Leave entry already exists with the same details.');
    }

    // Create the new leave master entry
    const newLeaveMaster = await LeaveMaster.create({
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
      status,
    });

    return newLeaveMaster;
  } catch (error) {
    console.error('Error in createLeaveMaster repository:', error.message);
    throw error; // Rethrow error to be handled by the service/controller
  }
};
const fetchLeaveMaster = async (hospital_id, unit_id) => {
  try {
    // Fetch leave entries with associations
    const leaveEntries = await LeaveMaster.findAll({
      where: { hospital_id, unit_id },
      include: [
        {
          model: Role,
          as: 'role',
          attributes: ['id', 'roleName'], // Specify attributes to fetch
        },
        {
          model: Department,
          as: 'department',
          attributes: ['id', 'name'],
        },
        {
          model: StaffDesignation,
          as: 'staffdesignations',
          attributes: ['id', 'designation'],
        },
        {
          model: Specialization,
          as: 'specialization',
          attributes: ['id', 'specialization_name'],
        },
        {
          model: Hospital,
          as: 'hospital',
          attributes: ['id', 'name'],
        },
        {
          model: HospitalLocation,
          as: 'hospitalLocation',
          attributes: ['id', 'address'],
        },
      ],
    });

    return leaveEntries;
  } catch (error) {
    console.error('Error fetching LeaveMaster records:', error.message);
    throw error;
  }
};
const updateLeaveMaster = async (leavemasterData) => {
  try {
    const {
      hospital_id,
      unit_id,
      id,
      ...fieldsToUpdate
    } = leavemasterData;

    console.log('Searching for leave master with the following parameters:', {
      hospital_id,
      unit_id,
      id,
    });

    // Find the roster by hospital_id, unit_id, employee_id, and id
    const leavemasterToUpdate = await LeaveMaster.findOne({
      where: {
        hospital_id,
        unit_id,
        id, // Search by ID
      },
    });

    if (!leavemasterToUpdate) {
      throw new Error('Leave master not found for the given hospital_id, unit_id, and id');
    }

    console.log('Fields to update:', fieldsToUpdate);

    // Update the roster with all fields provided
    await leavemasterToUpdate.update({
      ...fieldsToUpdate, // Include any additional fields to be updated
    });

    return leavemasterToUpdate;
  } catch (error) {
    console.error('Error in updateLeaveMaster repository:', error.message);
    throw error;
  }
};

const deleteLeaveMasterById = async (id) => {
  try {
    console.log('Searching for leave master to delete with ID:', id);

    // Find the leave master by ID
    const leaveMasterToDelete = await LeaveMaster.findByPk(id);

    if (!leaveMasterToDelete) {
      throw new Error('Leave master not found for the given ID');
    }

    console.log('Deleting leave master:', leaveMasterToDelete);

    // Delete the leave master
    await leaveMasterToDelete.destroy();

    return { message: 'Leave master successfully deleted', leaveMaster: leaveMasterToDelete };
  } catch (error) {
    console.error('Error in deleteLeaveMasterById repository:', error.message);
    throw error;
  }
};




const cancelLeaveMaster = async (id, leave_type, hospital_id, unit_id) => {
  try {
    // Find the staff member by employee_id
    const leavemaster = await LeaveMaster.findOne({
      where: {
        id,
        leave_type,
        hospital_id,
        unit_id
      },
    });

    if (!leavemaster) {
      // If the staff is not found, throw an error
      throw new Error('Levae master not found');
    }
    leavemaster.status = 'Cancelled';
    await leavemaster.save();

    return leavemaster;
  } catch (error) {
    console.error('Error in cancelLeaveMaster repository:', error.message);
    throw error; // Rethrow error to be caught in the service layer
  }
};




const createShiftMaster = async (shiftData) => {
  try {
    // Check if a shift already exists with the provided data
    const existingShift = await ShiftMaster.findOne({
      where: {
        hospital_id: shiftData.hospital_id,
        unit_id: shiftData.unit_id,
        role_id: shiftData.role_id,
        designation_id: shiftData.designation_id,
        department_id: shiftData.department_id,
        specialization_id: shiftData.specialization_id,
        from_date: shiftData.from_date,
        to_date: shiftData.to_date,
        shift: shiftData.shift,
        start_time: shiftData.start_time,
        end_time: shiftData.end_time,
      },
    });

    // If the shift exists, return it
    if (existingShift) {
      return { exists: true, data: existingShift };
    }

    // If no shift exists, create a new one
    const newShift = await ShiftMaster.create(shiftData);
    return { exists: false, data: newShift };
  } catch (error) {
    console.error('Error in createShiftMaster repository:', error.message);
    throw error; // Propagate the error for the service/controller to handle
  }
};

const fetchShiftMaster = async (filters) => {
  try {
    const { hospital_id, unit_id, id } = filters;

    const whereClause = {
      ...(hospital_id && { hospital_id }),
      ...(unit_id && { unit_id }),
      ...(id && { id: parseInt(id) }) // Ensure ID is treated as integer
    };

    const shiftEntries = await ShiftMaster.findAll({
      where: whereClause,
      include: [
        {
          model: Role,
          as: 'role',
          attributes: ['id', 'roleName'],
        },
        {
          model: Department,
          as: 'department',
          attributes: ['id', 'name'],
        },
        {
          model: StaffDesignation,
          as: 'staffdesignations',
          attributes: ['id', 'designation'],
        },
        {
          model: Specialization,
          as: 'specialization',
          attributes: ['id', 'specialization_name'],
        },
        {
          model: Hospital,
          as: 'hospital',
          attributes: ['id', 'name'],
        },
        {
          model: HospitalLocation,
          as: 'hospitalLocation',
          attributes: ['id', 'address'],
        },
      ],
    });

    return shiftEntries;
  } catch (error) {
    console.error('Error fetching ShiftMaster records:', error.message);
    throw error;
  }
};


const updateShiftMaster = async (shiftmasterData) => {
  try {
    const {
      hospital_id,
      unit_id,
      id,
      ...fieldsToUpdate
    } = shiftmasterData;

    console.log('Searching for shift master with the following parameters:', {
      hospital_id,
      unit_id,
      id,
    });

    // Find the roster by hospital_id, unit_id, employee_id, and id
    const shiftmasterToUpdate = await ShiftMaster.findOne({
      where: {
        hospital_id,
        unit_id,
        id, // Search by ID
      },
    });

    if (!shiftmasterToUpdate) {
      throw new Error('Shift master not found for the given hospital_id, unit_id, and id');
    }

    console.log('Fields to update:', fieldsToUpdate);

    // Update the roster with all fields provided
    await shiftmasterToUpdate.update({
      ...fieldsToUpdate, // Include any additional fields to be updated
    });

    return shiftmasterToUpdate;
  } catch (error) {
    console.error('Error in updateShiftMaster repository:', error.message);
    throw error;
  }
};

const deleteShiftMasterById = async (id) => {
  try {
    console.log('Searching for shift master to delete with ID:', id);

    // Find the shift master by ID
    const shiftmasterToDelete = await ShiftMaster.findByPk(id);

    if (!shiftmasterToDelete) {
      throw new Error('Shift master not found for the given ID');
    }

    console.log('Deleting shift master:', shiftmasterToDelete);

    // Delete the shift master
    await shiftmasterToDelete.destroy();

    return { message: 'Shift master successfully deleted', shiftmaster: shiftmasterToDelete };
  } catch (error) {
    console.error('Error in deleteShiftMasterById repository:', error.message);
    throw error;
  }
};

const cancelShiftMaster = async (id, hospital_id, unit_id) => {
  try {
    // Find the staff member by employee_id
    const shiftmaster = await ShiftMaster.findOne({
      where: {
        id,
        hospital_id,
        unit_id
      },
    });

    if (!shiftmaster) {
      // If the staff is not found, throw an error
      throw new Error('Shift master not found');
    }
    shiftmaster.status = 'Cancelled';
    await shiftmaster.save();

    return shiftmaster;
  } catch (error) {
    console.error('Error in cancelShiftMaster repository:', error.message);
    throw error; // Rethrow error to be caught in the service layer
  }
};

const getStaffById = async (id) => {
  try {
    return await Staff.findOne({
      where: { id: id },
      include: [
        { model: Role, as: 'role', attributes: ['id', 'roleName', 'is_doctor', 'is_nurse'] },
        { model: StaffDesignation, as: 'staffdesignations', attributes: ['id', 'designation'] },
        { model: Department, as: 'department', attributes: ['id', 'name'] },
        { model: Specialization, as: 'specialization', attributes: ['id', 'specialization_name'] },
        { model: Hospital, as: 'hospital', attributes: ['id', 'name'], },
        { model: HospitalLocation, as: 'hospitalLocation', attributes: ['id', 'name'] },
      ],
    });
  } catch (error) {
    console.error('Error in cancelShiftMaster repository:', error.message);
    throw error; // Rethrow error to be caught in the service layer
  }
}




const getStaffByDepartmentId = async (department_id) => {
  try {
    return await Staff.findAll({
      where: { department_id: department_id },
      include: [
        { model: Role, as: 'role', attributes: ['id', 'roleName'] },
        { model: StaffDesignation, as: 'staffdesignations', attributes: ['id', 'designation'] },
        { model: Department, as: 'department', attributes: ['id', 'name'] },
        { model: Specialization, as: 'specialization', attributes: ['id', 'specialization_name'] },
      ],
    });
  } catch (error) {
    console.error('Error in cancelShiftMaster repository:', error.message);
    throw error; // Rethrow error to be caught in the service layer
  }
}






module.exports = { createStaff, fetchStaff, updateStaff, cancelStaff, createLeave, fetchLeave, createRoster, fetchRoster, createAttendance, fetchAttendance, cancelLeave, cancelRoster, updateRoster, cancelAttendance, createHoliday, fetchHoliday, createLeaveMaster, fetchLeaveMaster, createShiftMaster, fetchShiftMaster, updateAttendance, updateHoliday, cancelHoliday, updateLeaveMaster, cancelLeaveMaster, updateShiftMaster, cancelShiftMaster, deleteHolidayById, deleteShiftMasterById, deleteLeaveMasterById, getStaffById, getStaffByDepartmentId };
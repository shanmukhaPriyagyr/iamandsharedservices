const billingRepository = require('../repositories/billingRepository'); // Adjust the path

const { sendVCEmail } = require('../utils/mailer');
const createCharge = async (data) => {
  try {
    // Call repository to create the charge
    const charge = await billingRepository.createCharge(data);
    return charge;
  } catch (error) {
    console.error('Error in service layer:', error.message);
    throw error;
  }
};
// const fetchCharges = async (department_name, charge_category, service_name) => {
//     try {
//       const charge = await billingRepository.fetchCharges(department_name, charge_category, service_name);
//       return charge; // Return the single charge object
//     } catch (error) {
//       console.error('Error in service layer:', error.message);
//       throw error;
//     }
//   }; 

const fetchCharges = async (filters) => {
  try {
    const charge = await billingRepository.fetchCharges(filters);
    return charge; // Return the single charge object
  } catch (error) {
    console.error('Error in service layer:', error.message);
    throw error;
  }
};
const fetchAllCharges = async (filters) => {
  try {
    const charge = await billingRepository.fetchAllCharges(filters);
    return charge; // Return the single charge object
  } catch (error) {
    console.error('Error in service layer:', error.message);
    throw error;
  }
};
const updateCharge = async (id, data) => {
  try {
    const charge = await billingRepository.updateCharge(id, data);
    return charge;
  } catch (error) {
    console.error('Error in service layer (update):', error.message);
    throw error;
  }
};

const fetchChargeCategories = async () => {
  try {
    const chargeCategory = await billingRepository.fetchChargeCategories();
    return chargeCategory; // Return the single charge object
  } catch (error) {
    console.error('Error in service layer:', error.message);
    throw error;
  }
};


const fetchChargeSubCategories = async (chargeCategory_name) => {
  try {
    return await billingRepository.fetchChargeSubCategories(chargeCategory_name);
  } catch (error) {
    console.error('Error in service layer:', error.message);
    throw error;
  }
};



const fetchTPAList = async () => {
  try {
    const tpaName = await billingRepository.fetchTPAList();
    return tpaName; // Return the single charge object
  } catch (error) {
    console.error('Error in service layer:', error.message);
    throw error;
  }
};


// const createPackageAndCalculateTotal = async (packages) => {
//   try {
//     const results = [];

//     for (const pkg of packages) {
//       const newPackage = await billingRepository.createPackage(pkg);
//       const totalCharges = await billingRepository.calculateTotalCharges(pkg.package_name);
//       const updatedTotal = await billingRepository.updateTotalPackage(pkg.package_name, totalCharges, pkg.hospital_id, pkg.unit_id);

//       results.push({ newPackage, totalCharges, updatedTotal });
//     }

//     return results;
//   } catch (error) {
//     console.error('Error in service layer:', error.message);
//     throw error;
//   }
// };
const createPackage = async (requests) => {
  return await billingRepository.createPackage(requests);
};



const fetchPackageByName = async (package_name, hospital_id, unit_id) => {
  try {
    const packageName = await billingRepository.fetchPackageByName(package_name, hospital_id, unit_id);
    return packageName; // Return the single charge object
  } catch (error) {
    console.error('Error in service layer:', error.message);
    throw error;
  }
};







const fetchPackages = async (hospital_id, unit_id) => {
  try {
    const packageName = await billingRepository.fetchPackages(hospital_id, unit_id);
    return packageName; // Return the single charge object
  } catch (error) {
    console.error('Error in service layer:', error.message);
    throw error;
  }
};


const createAdvanceMaster = async (data) => {
  try {
    const result = await billingRepository.createAdvanceMaster(data);
    return result;
  } catch (error) {
    throw new Error(`Service Error: ${error.message}`);
  }
};
const fetchAdvanceMaster = async (hospital_id, unit_id) => {
  try {
    const advanceName = await billingRepository.fetchAdvanceMaster(hospital_id, unit_id);
    return advanceName; // Return the single charge object
  } catch (error) {
    console.error('Error in service layer:', error.message);
    throw error;
  }
};
const updatePackageItemById = async (id, updateData) => {
  try {
    if (!id || typeof updateData !== 'object') {
      throw new Error('Valid package ID and update data are required');
    }




    const updatedPackage = await billingRepository.updatePackageItemById(id, updateData);
    if (!updatedPackage) {
      throw new Error('Package not found or no changes made');
    }

    const { package_name } = updatedPackage;
    const totalPrice = await billingRepository.calculateTotalPrice(package_name);
    await billingRepository.updateTotalPrice(package_name, totalPrice);
    const updatedBalance = await billingRepository.getPackageBalance(package_name);

    if (!updatedBalance) {
      throw new Error(`PackageTotalBalance entry for package_name ${package_name} not found`);
    }
    const { total_price, discount_percentage, discount_price } = updatedBalance;
    const finalPrice = discount_percentage
      ? total_price - (total_price * (discount_percentage / 100))
      : total_price - discount_price;
    const finalBalanceUpdate = await billingRepository.updateFinalPrice(package_name, finalPrice);

    return { updatedPackage, finalBalanceUpdate };
  } catch (error) {
    throw new Error(`Service Error: ${error.message}`);
  }
};



const updatePackage = async (id) => {
  try {
    if (!id) {
      throw new Error('Valid package ID is required');
    }

    const updatedPackage = await billingRepository.updatePackage(id);

    if (!updatedPackage) {
      throw new Error('Package not found or no changes made');
    }

    return updatedPackage;
  } catch (error) {
    throw new Error(`Service Error: ${error.message}`);
  }
};


const updateAdvanceMasterById = async (id, updateData) => {
  // Check if the record exists
  const existingRecord = await billingRepository.findById(id);
  if (!existingRecord) {
    return null; // Return null if the record doesn't exist
  }

  // Update the record with the provided data
  const updatedRecord = await billingRepository.updateAdvanceMasterById(id, updateData);
  return updatedRecord;
};






const updateAdvanceMaster = async (id) => {
  try {
    if (!id) {
      throw new Error('Valid advance master ID is required');
    }

    const updatedAdvance = await billingRepository.updateAdvanceMaster(id);

    if (!updatedAdvance) {
      throw new Error('Advance master not found or no changes made');
    }

    return updatedAdvance;
  } catch (error) {
    throw new Error(`Service Error: ${error.message}`);
  }
};

const deletePackageItemById = async (id) => {
  try {
    const deletePackage = await billingRepository.deletePackageItemById(id);
    return deletePackage;
  } catch (error) {
    throw new Error(`Service Error: ${error.message}`);
  }
};

const fetchPackageInstallmentMaster = async (hospital_id, unit_id, no_of_installment) => {
  try {
    const installment = await billingRepository.fetchPackageInstallmentMaster(hospital_id, unit_id, no_of_installment);
    return installment; // Return the single charge object
  } catch (error) {
    console.error('Error in service layer:', error.message);
    throw error;
  }
};






// const generateAndSaveVCUrls = async (appointmentId, appointmentData) => {
//   const roomId = await billingRepository.getRoomIdByAppointment(appointmentId);

//   const vcUrl = `http://localhost:3000`;
//   const doctor_url = `${vcUrl}/doctor/${roomId}`;
//   const patient_url = `${vcUrl}/patient/${roomId}`;

//   // Merge the generated URLs into the appointment data
//   const dataToSave = {
//     appt_id: appointmentId,
//     ...appointmentData,
//     doctor_url,
//     patient_url,
//   };

//   // Save the record
//   const savedRecord = await billingRepository.createVcAppointment(dataToSave);

//   return {
//     message: 'VC URLs generated and saved successfully',
//     appointment_id: appointmentId,
//     doctor_url,
//     patient_url,
//     savedRecord
//   };
// };

const generateAndSaveVCUrls = async (appointmentId, appointmentData) => {
  const roomId = await billingRepository.getRoomIdByAppointment(appointmentId);
  const vcUrl = `http://192.168.1.111:5005/vc`;
  // const vcUrl = `https://31.97.206.229:5005/vc`;
  // const vcUrl = `https://giostar.gyroitsolutions.com/vc`;
  const doctor_url = `${vcUrl}/doctor/${roomId}`;
  const patient_url = `${vcUrl}/patient/${roomId}`;

  const dataToSave = {
    appt_id: appointmentId,
    ...appointmentData,
    doctor_url,
    patient_url,
  };

  const savedRecord = await billingRepository.createVcAppointment(dataToSave);

  // 📨 Send VC URLs via email after saving
  try {
    const { doctor_email, patient_email, appointment_date, slot_time } = appointmentData;
    // const patient_email = `pruthvigovindraj21@gmail.com`;
    // const doctor_email = `pruthvi.g@gyroitsolutions.com`;
    if (doctor_email) {
      console.log("It came")
      await sendVCEmail({
        to: doctor_email,
        subject: 'Your Video Consultation Link',
        text: `Your appointment is scheduled at ${appointment_date} ${slot_time}\nJoin here: ${doctor_url}`,
      });
    }

    if (patient_email) {
      console.log("It came")
      await sendVCEmail({
        to: patient_email,
        subject: 'Your Video Consultation Link',
        text: `Your appointment is scheduled at ${appointment_date} ${slot_time}\nJoin here: ${patient_url}`,
      });
    }
  } catch (emailError) {
    console.error('Failed to send email:', emailError.message);
  }

  return {
    message: 'VC URLs generated, saved, and email sent successfully',
    appointment_id: appointmentId,
    doctor_url,
    patient_url,
    savedRecord
  };
};








const getVcAppointmentsByAppointmentId = async (appt_id) => {
  try {
    const appointment = await billingRepository.getVcAppointmentsByAppointmentId(appt_id);
    return appointment; // Return the single charge object
  } catch (error) {
    console.error('Error in service layer:', error.message);
    throw error;
  }
};


const updateVcAppointment = async (appointment_id, updateData) => {

  const updatedRecord = await billingRepository.updateVcAppointment(appointment_id, updateData);
  return updatedRecord;
};





// const uploadDocument = async (file, type, appointmentId) => {
//   return await billingRepository.uploadDocument(file.path, type, appointmentId);
// };








// const getDocumentByType = async (appointmentId, type) => {
//   return await billingRepository.getDocumentByType(appointmentId, type);
// };











module.exports = { fetchCharges, fetchChargeCategories, fetchChargeSubCategories, fetchTPAList, createPackage, fetchPackageByName, fetchPackages, createAdvanceMaster, fetchAdvanceMaster, updatePackageItemById, updatePackage, updateAdvanceMasterById, updateAdvanceMaster, deletePackageItemById, fetchPackageInstallmentMaster, generateAndSaveVCUrls, getVcAppointmentsByAppointmentId, updateVcAppointment, createCharge, updateCharge, fetchAllCharges };
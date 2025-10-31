const db = require('../models');
const path = require('path');
const fs = require('fs');
const Charges = db.Charges;
const ChargeCategory = db.ChargeCategory;
const ChargeSubCategory = db.ChargeSubCategory;
const TPAList = db.TPAList;

const Packages = db.Packages;
const PackageTotalBalance = db.PackageTotalBalance;



const AdvanceMaster = db.AdvanceMaster;
const PackageInstallmentMaster = db.PackageInstallmentMaster;
const VcAppointment = db.VcAppointment;






// const uploads = [];
const createCharge = async (data) => {
  // Find the last charge_code for the charge_category
  // const existingCharge = await Charges.findOne({
  //   where: { charge_category: data.charge_category },
  //   order: [['charge_code', 'ASC']],
  // });

  // // Reuse the existing charge_code or generate a new one
  // const chargeCode = existingCharge
  //   ? existingCharge.charge_code
  //   : `C${String((await Charges.count()) + 1).padStart(4, '0')}`;

  const lastCharge = await Charges.findOne({
    order: [['charge_code', 'DESC']],
  });

  
  const nextChargeCode = lastCharge
    ? `C${String(parseInt(lastCharge.charge_code.slice(1)) + 1).padStart(4, '0')}`
    : 'C0001';

  // Assign the generated codes to the data
  // data.charge_code = chargeCode;
  data.charge_code = nextChargeCode;

  // Create and save the new charge
  const newCharge = await Charges.create(data);

  return newCharge;
};


// const fetchCharges = async (department_name, charge_category, service_name) => {
//   try {
//     // Fetch a single charge from the Charges table based on charge_type and charge_category
//     const charge = await Charges.findOne({
//       where: {
//         department_name: department_name,
//         charge_category: charge_category, 
//         service_name: service_name,
//       },
//     });

//     if (!charge) {
//       throw new Error('No charge found for the given type and category');
//     }

//     // Return the charge object in the expected format
//     return charge;
//   } catch (error) {
//     console.error('Error in fetching charges:', error.message);
//     throw error;
//   }
// };















const fetchCharges = async (filters) => {
  try {
    
    const { hospital_id, unit_id, charge_type, charge_category } = filters
    const whereClause = {
      ...(hospital_id && { hospital_id : hospital_id}),
      ...(unit_id && { unit_id : unit_id}),
      ...(charge_type && { charge_type : charge_type}),
      ...(charge_category && { charge_category : charge_category})
    }
    const charge = await Charges.findOne({
      where: whereClause
    });

    if (!charge) {
      throw new Error('No charge found for the given type and category');
    }
    return charge;
  } catch (error) {
    console.error('Error in fetching charges:', error.message);
    throw error;
  }
};

















const fetchAllCharges = async (filters) => {
  try {
    
    const { hospital_id, unit_id, charge_type, charge_category } = filters
    const whereClause = {
      ...(hospital_id && { hospital_id : hospital_id}),
      ...(unit_id && { unit_id : unit_id}),
      ...(charge_type && { charge_type : charge_type}),
      ...(charge_category && { charge_category : charge_category})
    }
    const charge = await Charges.findAll({
      where: whereClause
    });

    if (!charge) {
      throw new Error('No charge found for the given type and category');
    }
    return charge;
  } catch (error) {
    console.error('Error in fetching charges:', error.message);
    throw error;
  }
};



const updateCharge = async (id, data) => {
  const existingCharge = await Charges.findByPk(id);

  if (!existingCharge) {
    return null;
  }

  await existingCharge.update(data);
  return existingCharge;
};



const fetchChargeCategories = async () => {
  try {
    


    const chargeCategory = await ChargeCategory.findAll();
    return chargeCategory;
  } catch (error) {
    console.error('Error in fetching charge category:', error.message);
    throw error;
  }
};
const fetchChargeSubCategories = async (chargeCategory_name) => {
  try {
    
    const chargeCategory = await ChargeCategory.findOne({
      where: { chargeCategory_name: chargeCategory_name },
      attributes: ['id'], 
    });

    if (!chargeCategory) {
      throw new Error('chargeCategory not found');
    }

    
    const chargeSubCategory = await ChargeSubCategory.findAll({
      where: { chargeCategory_id: chargeCategory.id },
      attributes: ['id', 'chargeCategory_id', 'chargeSubCategory_name'], 
    });

    return chargeSubCategory;
  } catch (error) {
    console.error('Error in repository layer:', error.message);
    throw error;
  }
};
const fetchTPAList = async () => {
  try {
    const tpaName = await TPAList.findAll();

    return tpaName;
  } catch (error) {
    console.error('Error in fetching charge category:', error.message);
    throw error;
  }
};
// const createPackage = async (data) => {
//   const newPackage = await Packages.create(data);
//   return newPackage;
// };

// const calculateTotalCharges = async (package_name) => {
//   const total = await Packages.sum('total_price', {
//     where: { package_name },
//   });
//   return total || 0;
// };

// const updateTotalPackage = async (package_name, totalCharges, hospital_id, unit_id) => {
//   // Ensure unique constraint on package_name, hospital_id, and unit_id
//   const existingRecord = await PackageTotalBalance.findOne({
//     where: { package_name, hospital_id, unit_id },
//   });

//   if (existingRecord) {
//     // Update the existing record
//     await existingRecord.update({ final_price: totalCharges });
//     return existingRecord;
//   } else {
//     // Create a new record
//     const newRecord = await PackageTotalBalance.create({
//       package_name,
//       final_price: totalCharges,
//       hospital_id,
//       unit_id,
//     });
//     return newRecord;
//   }
// };


const createPackage = async (requests) => { 
  try {
      if (!Array.isArray(requests) || requests.length === 0) {
          throw new Error("Requests array is required and cannot be empty");
      }

      let allCreatedRecords = [];

      for (const request of requests) {
          const {
              hospital_id, unit_id, department_name, package_name, total_price, discount_percentage, discount_price, final_price, start_date, end_date, no_of_installment, no_of_day, status, items
          } = request;

          if (!Array.isArray(items) || items.length === 0) {
              throw new Error("Items array is required and cannot be empty in each request");
          }
          
          const packageData = {
              hospital_id, unit_id, department_name, package_name, total_price, discount_percentage, discount_price, final_price, start_date, end_date, no_of_installment, no_of_day, status
          };

          
          const createdPackage = await PackageTotalBalance.create(packageData);
          let createdRecords = [];

          for (const item of items) {
              
              const {
                 charge_code, charge_type, department_name, charge_category, standard_charges, qty, unit, discount, price
              } = item;

              
              if (!department_name || !charge_code || !charge_type || !charge_category || !standard_charges) {
                  throw new Error("All fields in items are required and cannot be null or undefined");
              }

              const postData = {
                  hospital_id, 
                  unit_id, 
                  package_name,
                  department_name, 
                  charge_code, 
                  charge_type, 
                  charge_category, 
                  standard_charges, 
                  qty, 
                  unit, 
                  discount, 
                  price
              };

             
              console.log("Creating PackageTotalBalance with data:", postData);

              
              const create = await Packages.create(postData);
              createdRecords.push(create);
          }

          allCreatedRecords.push({ PackageTotalBalance: createdPackage, Packages: createdRecords });
      }

      return { success: true, result: allCreatedRecords };
  } catch (error) {
      console.error('Error in createPackage:', error.message);
      throw new Error(error.message);
  }
};










  const fetchPackageByName = async (package_name, hospital_id, unit_id) => {
    try {
      
      const packageName = await Packages.findAll({
        where: {
          package_name : package_name,
          hospital_id : hospital_id,
          unit_id : unit_id,
        },
      }

      );
  
      
      return packageName;
    } catch (error) {
      console.error('Error in fetching package:', error.message);
      throw error;
    }
  };


  
  const fetchPackages = async (hospital_id, unit_id) => {
    try {
      
      const packageName = await PackageTotalBalance.findAll({
        where: {
          hospital_id : hospital_id,
          unit_id : unit_id,
        },
      }

      );
  
      
      return packageName;
    } catch (error) {
      console.error('Error in fetching package:', error.message);
      throw error;
    }
  };



  const createAdvanceMaster = async (data) => {
    try {
      
      const existingRecord = await AdvanceMaster.findOne({
        where: { advance_name: data.advance_name },
      });
  
      if (existingRecord) {
        throw new Error('Advance Master with the same name already exists');
      }
  
      
      const result = await AdvanceMaster.create(data);
      return result;
    } catch (error) {
      throw new Error(`Repository Error: ${error.message}`);
    }
  };

  const fetchAdvanceMaster = async (hospital_id, unit_id) => {
    try {
      
      const advanceName = await AdvanceMaster.findAll({
        where: {
          hospital_id : hospital_id,
          unit_id : unit_id,
        },
      }

      );
  
      
      return advanceName;
    } catch (error) {
      console.error('Error in fetching advance:', error.message);
      throw error;
    }
  };



  const updatePackageItemById = async (id, updateData) => {
    try {
      
      const packageToUpdate = await Packages.findByPk(id);
  
      if (!packageToUpdate) {
        throw new Error(`Package with ID ${id} not found`);
      }
  
     
      const updatedPackage = await packageToUpdate.update(updateData);
      return updatedPackage;
    } catch (error) {
      throw new Error(`Repository Error: ${error.message}`);
    }
  };
  
  const calculateTotalPrice = async (packageName) => {
    try {
      
      const result = await Packages.sum('price', {
        where: { package_name: packageName },
      });
      return result;
    } catch (error) {
      throw new Error(`Repository Error: ${error.message}`);
    }
  };
  
  const updateTotalPrice = async (packageName, totalPrice) => {
    try {
      
      const balance = await PackageTotalBalance.findOne({ where: { package_name: packageName } });
  
      if (!balance) {
        throw new Error(`PackageTotalBalance entry for package_name ${packageName} not found`);
      }
  
      await balance.update({ total_price: totalPrice });
  
      return balance;
    } catch (error) {
      throw new Error(`Repository Error: ${error.message}`);
    }
  };
  
  const getPackageBalance = async (packageName) => {
    try {
      
      const balance = await PackageTotalBalance.findOne({ where: { package_name: packageName } });
      return balance;
    } catch (error) {
      throw new Error(`Repository Error: ${error.message}`);
    }
  };

  

  const updateFinalPrice = async (packageName, finalPrice) => {
    try {
      const balance = await PackageTotalBalance.findOne({ where: { package_name: packageName } });
  

      if (!balance) {
        throw new Error(`PackageTotalBalance entry for package_name ${packageName} not found`);
      }
  
      await balance.update({ final_price: finalPrice });
      return balance;
    } catch (error) {
      throw new Error(`Repository Error: ${error.message}`);
    }
  };
  const updatePackage = async (id) => {
    try {
      const packageToUpdate = await PackageTotalBalance.findByPk(id);
  
      if (!packageToUpdate) {
        throw new Error(`Package with ID ${id} not found`);
      }
  
      packageToUpdate.status = packageToUpdate.status === 'active' ? 'inactive' : 'active';
      
      await packageToUpdate.save();
  
      return packageToUpdate;
    } catch (error) {
      throw new Error(`Repository Error: ${error.message}`);
    }
  };
  
const findById = async (id) => {
  return await AdvanceMaster.findByPk(id);
};

const updateAdvanceMasterById = async (id, updateData) => {
  const rowsUpdated = await AdvanceMaster.update(updateData, {
    where: { id }
  });
  if (rowsUpdated[0] === 0) {
    return null; 
  }

  const updatedRecord = await findById(id);
  return updatedRecord;
};





const updateAdvanceMaster = async (id) => {
  try {
    const advanceToUpdate = await AdvanceMaster.findByPk(id);

    if (!advanceToUpdate) {
      throw new Error(`Advance master with ID ${id} not found`);
    }

    advanceToUpdate.status = advanceToUpdate.status === 'active' ? 'inactive' : 'active';
    
    await advanceToUpdate.save();

    return advanceToUpdate;
  } catch (error) {
    throw new Error(`Repository Error: ${error.message}`);
  }
};

const deletePackageItemById = async (id) => {
  try {
    
    const packageToDelete = await Packages.findByPk(id);

    if (!packageToDelete) {
      throw new Error(`Package with ID ${id} not found`);
    }

    
    const deletePackage = await Packages.destroy({ where : {id}});
    
  } catch (error) {
    throw new Error(`Repository Error: ${error.message}`);
  }
};


const fetchPackageInstallmentMaster = async (hospital_id, unit_id, no_of_installment) => {
  try {
    
    const installment = await PackageInstallmentMaster.findAll({
      where: {
        hospital_id : hospital_id,
        unit_id : unit_id,
        no_of_installment: no_of_installment,
      },
    }

    );

  
    return installment;
  } catch (error) {
    console.error('Error in fetching installment:', error.message);
    throw error;
  }
};
const getRoomIdByAppointment = async (appointment_id) => {
  // Static format or pull from DB
  return `${appointment_id}`;
};
const createVcAppointment = async (appointmentData) => {
  const created = await VcAppointment.create(appointmentData);
  return created;
};


const getVcAppointmentsByAppointmentId = async (appt_id) => {
  try {
    
    const appointment = await VcAppointment.findAll({
      where: {
        appt_id: appt_id,
      },
    }

    );

  
    return appointment;
  } catch (error) {
    console.error('Error in fetching installment:', error.message);
    throw error;
  }
};




// const uploadSessionIfNeeded = async (appointment_id, updateData) => {
//   if (updateData.is_doctor_left === true && updateData.is_patient_left === true) {
//     const appointment = await VcAppointment.findOne({
//       where: { appt_id: appointment_id }
//     });

//     if (!appointment) return null;

//     // Simulated local recording path
//     const recordingPath = path.join(__dirname, '../utils/recordings', `${appointment_id}.mp4`);

//     // Check if file exists (optional safety)
//     const fileExists = fs.existsSync(recordingPath);

//     if (fileExists) {
//       updateData.upload_session = recordingPath;
//     } else {
//       updateData.upload_session = 'Recording not found';
//     }

//     // Optional: Calculate session duration
//     // const start = new Date(appointment.start_time);
//     // const end = new Date(appointment.end_time);

//     // if (!isNaN(start) && !isNaN(end) && end > start) {
//     //   const durationMinutes = Math.floor((end - start) / 60000);
//     //   updateData.session_duration = `${durationMinutes} mins`;
//     // }
//   }

//   return updateData;
// };

// const updateVcAppointment = async (appointment_id, updateData) => {
//   updateData = await uploadSessionIfNeeded(appointment_id, updateData);

//   const rowsUpdated = await VcAppointment.update(updateData, {
//     where: { appt_id: appointment_id }
//   });

//   if (rowsUpdated[0] === 0) {
//     return null;
//   }

//   const updatedRecord = await VcAppointment.findOne({
//     where: { appt_id: appointment_id }
//   });

//   return updatedRecord;
// };
const updateVcAppointment = async (appointment_id, updateData) => {
  const rowsUpdated = await VcAppointment.update(updateData, {
    where: { appt_id : appointment_id }
  });
  if (rowsUpdated[0] === 0) {
    return null; 
  }

  const updatedRecord = await VcAppointment.findOne({
    where: { appt_id : appointment_id }
  });
  return updatedRecord;
};
















// const uploadDocument = async (filePath, type, appointmentId) => {
//   const updateData =
//     type == 'doctor'
//       ? { doctor_upload_document: filePath }
//       : { patient_upload_document: filePath };

//   const [updatedRows] = await VcAppointment.update(updateData, {
//     where: { appt_id: appointmentId },
//   });

//   if (updatedRows === 0) {
//     throw new Error('Appointment not found or update failed');
//   }

//   return { appointmentId, ...updateData };
// };


// const getDocumentByType = async (appointmentId, type) => {
//   const appointment = await VcAppointment.findOne({ where: { appt_id: appointmentId } });

//   if (!appointment) {
//     throw new Error('Appointment not found');
//   }

//   const documentPath =
//     type === 'doctor'
//       ? appointment.doctor_upload_document
//       : appointment.patient_upload_document;

//   if (!documentPath) {
//     throw new Error(`No ${type} document uploaded`);
//   }

//   return {
//     filePath: documentPath,
//     actualFilename: path.basename(documentPath),
//   };
// };

module.exports = { fetchCharges, fetchChargeCategories, fetchChargeSubCategories, fetchTPAList, createPackage, fetchPackageByName, fetchPackages, createAdvanceMaster, fetchAdvanceMaster, updatePackageItemById, calculateTotalPrice, updateTotalPrice, updateFinalPrice, getPackageBalance, updatePackage, findById, updateAdvanceMasterById, updateAdvanceMaster, deletePackageItemById, fetchPackageInstallmentMaster, getRoomIdByAppointment, createVcAppointment, getVcAppointmentsByAppointmentId, updateVcAppointment, createCharge, updateCharge, fetchAllCharges };
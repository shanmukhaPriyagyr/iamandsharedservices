const billingService = require('../services/billingService'); // Adjust the path
// const fs = require('fs');
// const path = require('path');
// const mime = require('mime-types');
const createCharge = async (req, res, next) => {
  try {
      const data = req.body;

      // Validate input
      if (!data.hospital_id || !data.department_name || !data.charge_category || !data.service_name || !data.standard_charges) {
          return res.status(400).json({ message: 'Bad Request: Required fields are missing.' });
      }

      const charge = await billingService.createCharge(data);
      res.status(201).json(charge); // Return the newly created charge
  } catch (error) {
      next(error);
  }
};
// const fetchCharges = async (req, res, next) => {
//   try {
//     const { charge_type, charge_category } = req.query;

//     if (!charge_type || !charge_category) {
//       return res
//         .status(400)
//         .json({ message: 'Bad Request: charge_type, charge_category is required.' });
//     }

//     const charge = await billingService.fetchCharges(charge_type, charge_category);
//     if (charge) {
//       res.json(charge); // Directly return the charge object
//     } else {
//       res.status(404).json({ message: 'No charge found for the given charge_type and charge_category.' });
//     }
//   } catch (error) {
//     next(error);
//   }
// };
const fetchCharges = async (req, res, next) => {
  try {
    const { hospital_id, unit_id, charge_type, charge_category } = req.query;

    // if (!charge_type || !charge_category) {
    //   return res
    //     .status(400)
    //     .json({ message: 'Bad Request: charge_type, charge_category is required.' });
    // }

    const charge = await billingService.fetchCharges({hospital_id, unit_id, charge_type, charge_category});
    if (charge) {
      res.json(charge);
    } else {
      res.status(404).json({ message: 'No charge found for the given charge_type and charge_category.' });
    }
  } catch (error) {
    next(error);
  }
};






const fetchAllCharges = async (req, res, next) => {
  try {
    const { hospital_id, unit_id, charge_type, charge_category } = req.query;

    // if (!charge_type || !charge_category) {
    //   return res
    //     .status(400)
    //     .json({ message: 'Bad Request: charge_type, charge_category is required.' });
    // }

    const charge = await billingService.fetchAllCharges({hospital_id, unit_id, charge_type, charge_category});
    if (charge) {
      res.json(charge);
    } else {
      res.status(404).json({ message: 'No charge found for the given charge_type and charge_category.' });
    }
  } catch (error) {
    next(error);
  }
};


const updateCharge = async (req, res, next) => {
  try {
    const chargeId = req.params.id;
    const data = req.body;

    if (!chargeId) {
      return res.status(400).json({ message: 'Charge ID is required.' });
    }

    const updatedCharge = await billingService.updateCharge(chargeId, data);

    if (!updatedCharge) {
      return res.status(404).json({ message: 'Charge not found or update failed.' });
    }

    res.status(200).json(updatedCharge);
  } catch (error) {
    next(error);
  }
};

  const fetchChargeCategories = async (req, res, next) => {
    try {
      const chargeCategory = await billingService.fetchChargeCategories();
      if (chargeCategory) {
        res.json(chargeCategory); // Directly return the charge object
      } else {
        res.status(404).json({ message: 'No charge category found.' });
      }
    } catch (error) {
      next(error);
    }
  };
  const fetchChargeSubCategories = async (req, res, next) => {
    try {
      const { chargeCategory_name } = req.query;
  
      if (!chargeCategory_name) {
        return res
          .status(400)
          .json({ message: 'Bad Request: chargeCategory_name is required.' });
      }
  
      const chargeSubCategory = await billingService.fetchChargeSubCategories(chargeCategory_name);
      if (chargeSubCategory.length > 0) {
        res.json(chargeSubCategory);
      } else {
        res.status(404).json({ message: 'No chargeSubCategory found for the given charge category.' });
      }
    } catch (error) {
      next(error);
    }
  };


  const fetchTPAList = async (req, res, next) => {
    try {
      const tpaName = await billingService.fetchTPAList();
      if (tpaName) {
        res.json(tpaName); // Directly return the charge object
      } else {
        res.status(404).json({ message: 'No TPA name found.' });
      }
    } catch (error) {
      next(error);
    }
  };


  // const createPackage = async (req, res, next) => {
  //   try {
  //     const { packages } = req.body; // Expect an array of packages in the request body
  
  //     if (!Array.isArray(packages) || packages.length === 0) {
  //       return res.status(400).json({ message: 'Bad Request: Packages must be a non-empty array.' });
  //     }
  
  //     // Validate each package in the array
  //     for (const pkg of packages) {
  //       const { hospital_id, unit_id, package_name, department_name, charge_type, charge_category, standard_charges, charge_code } = pkg;
  //       if (!hospital_id || !unit_id || !package_name || !department_name || !charge_category || !charge_type || !standard_charges || !charge_code) {
  //         return res.status(400).json({ message: 'Bad Request: Missing required fields in one or more packages.' });
  //       }
  //     }
  
  //     // Call service method to create packages and calculate totals
  //     const results = await billingService.createPackageAndCalculateTotal(packages);
  
  //     res.status(201).json(results);
  //   } catch (error) {
  //     console.error(error);
  //     res.status(500).json({ message: 'Internal Server Error', error: error.message });
  //   }
  // };
  
  const createPackage = async (req, res) => {
    try {
        const { requests } = req.body;

        if (!requests || !Array.isArray(requests) || requests.length === 0) {
            return res.status(400).json({ success: false, message: "Requests array is required" });
        }

        for (const request of requests) {
            if (!Array.isArray(request.items) || request.items.length === 0) {
                return res.status(400).json({ success: false, message: "Items array is required in each request" });
            }
            for (const item of request.items) {
                const requiredFields = ['charge_code', 'charge_type', 'charge_category', 'standard_charges'];
                for (const field of requiredFields) {
                    if (!item[field]) {
                        return res.status(400).json({
                            success: false,
                            message: `${field} is required in items`,
                        });
                    }
                }
            }
        }

        const result = await billingService.createPackage(requests);
        res.status(200).json(result);
    } catch (error) {
        console.error("Error in createPackage controller:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

const fetchPackageByName = async (req, res, next) => {
  try {
    const { package_name, hospital_id, unit_id } = req.query;
  
      if (!package_name || !hospital_id || !unit_id) {
        return res
          .status(400)
          .json({ message: 'Bad Request: package_name, hospital_id, unit_id is required.' });
      }
    const packageName = await billingService.fetchPackageByName(package_name, hospital_id, unit_id);
    if (packageName) {
      res.json(packageName); // Directly return the charge object
    } else {
      res.status(404).json({ message: 'No Package name found.' });
    }
  } catch (error) {
    next(error);
  }
};



const fetchPackages = async (req, res, next) => {
  try {
    const { hospital_id, unit_id } = req.query;
  
      if (!hospital_id || !unit_id) {
        return res
          .status(400)
          .json({ message: 'Bad Request: hospital_id, unit_id is required.' });
      }
    const packageName = await billingService.fetchPackages(hospital_id, unit_id);
    if (packageName) {
      res.json(packageName); // Directly return the charge object
    } else {
      res.status(404).json({ message: 'No Package name found.' });
    }
  } catch (error) {
    next(error);
  }
};





const createAdvanceMaster = async (req, res) => {
  try {
    const advanceMasterData = req.body; // Retrieve data from the request body
    const result = await billingService.createAdvanceMaster(advanceMasterData);
    res.status(201).json({
      message: 'Advance Master created successfully',
      data: result,
    });
  } catch (error) {
    if (error.message.includes('already exists')) {
      return res.status(409).json({
        message: error.message,
      });
    }
    res.status(500).json({
      message: 'Error creating Advance Master',
      error: error.message,
    });
  }
};

const fetchAdvanceMaster = async (req, res, next) => {
  try {
    const { hospital_id, unit_id } = req.query;
  
      if (!hospital_id || !unit_id) {
        return res
          .status(400)
          .json({ message: 'Bad Request: hospital_id, unit_id is required.' });
      }
    const advanceName = await billingService.fetchAdvanceMaster(hospital_id, unit_id);
    if (advanceName) {
      res.json(advanceName); // Directly return the charge object
    } else {
      res.status(404).json({ message: 'No Advance name found.' });
    }
  } catch (error) {
    next(error);
  }
};

const updatePackageItemById = async (req, res) => {
  try {
    const { id } = req.params; // Use params for ID
    const updateData = req.body;

    if (!id) {
      return res.status(400).json({
        message: 'Package ID is required',
      });
    }

    const result = await billingService.updatePackageItemById(id, updateData);

    res.status(200).json({
      message: 'Package updated successfully',
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error updating package',
      error: error.message,
    });
  }
};

const updatePackage = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        message: 'Package ID is required',
      });
    }

    const result = await billingService.updatePackage(id);

    res.status(200).json({
      message: 'Package status toggled successfully',
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error updating package status',
      error: error.message,
    });
  }
};



const updateAdvanceMasterById = async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  try {
    const result = await billingService.updateAdvanceMasterById(id, updateData);

    if (!result) {
      return res.status(404).json({ message: 'AdvanceMaster not found' });
    }

    return res.status(200).json({
      message: 'AdvanceMaster updated successfully',
      data: result,
    });
  } catch (error) {
    console.error('Error in controller:', error);
    return res.status(500).json({
      message: 'Error updating AdvanceMaster',
      error: error.message,
    });
  }
};
const updateAdvanceMaster = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        message: 'Advance master ID is required',
      });
    }

    const result = await billingService.updateAdvanceMaster(id);

    res.status(200).json({
      message: 'Advance master status toggled successfully',
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error updating advance master status',
      error: error.message,
    });
  }
};



const deletePackageItemById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        message: 'Package ID is required',
      });
    }

    const result = await billingService.deletePackageItemById(id);

    res.status(200).json({
      message: 'Package deleted successfully',
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error deleting package',
      error: error.message,
    });
  }
};





const fetchPackageInstallmentMaster = async (req, res, next) => {
  try {
    const { hospital_id, unit_id, no_of_installment } = req.query;
  
      if (!hospital_id || !unit_id || !no_of_installment) {
        return res
          .status(400)
          .json({ message: 'Bad Request: hospital_id, unit_id is required.' });
      }
    const installment = await billingService.fetchPackageInstallmentMaster(hospital_id, unit_id, no_of_installment);
    if (installment) {
      res.json(installment); // Directly return the charge object
    } else {
      res.status(404).json({ message: 'No installment found.' });
    }
  } catch (error) {
    next(error);
  }
};
const getVCUrls = async (req, res) => {
  try {
    const { appointment_id } = req.params;
    const appointmentData = req.body; // Remaining appointment details come from request body

    const result = await billingService.generateAndSaveVCUrls(appointment_id, appointmentData);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



const getVcAppointmentsByAppointmentId = async (req, res, next) => {
  try {
    const { appt_id } = req.query;
  
      if (!appt_id) {
        return res
          .status(400)
          .json({ message: 'Bad Request: hospital_id, unit_id is required.' });
      }
    const appointment = await billingService.getVcAppointmentsByAppointmentId(appt_id);
    if (appointment) {
      res.json(appointment); // Directly return the charge object
    } else {
      res.status(404).json({ message: 'No appointment found.' });
    }
  } catch (error) {
    next(error);
  }
};


const updateVcAppointment = async (req, res) => {
  const { appointment_id } = req.params;
  const updateData = req.body;

  try {
    const result = await billingService.updateVcAppointment(appointment_id, updateData);

    if (!result) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    return res.status(200).json({
      message: 'Appointment updated successfully',
      data: result,
    });
  } catch (error) {
    console.error('Error in controller:', error);
    return res.status(500).json({
      message: 'Error updating Appointment',
      error: error.message,
    });
  }
};
// const updateVcAppointment = async (req, res) => {
//   const { appointment_id } = req.params;
//   let updateData = req.body;

//   // If file is uploaded, store its path
//   if (req.file) {
//     updateData.upload_session = req.file.path;
//   }

//   // Convert boolean-like strings to actual booleans if needed
//   // if (updateData.is_doctor_left) {
//   //   updateData.is_doctor_left = updateData.is_doctor_left === 'true';
//   // }
//   // if (updateData.is_patient_left) {
//   //   updateData.is_patient_left = updateData.is_patient_left === 'true';
//   // }

//   try {
//     const result = await billingService.updateVcAppointment(appointment_id, updateData);

//     if (!result) {
//       return res.status(404).json({ message: 'Appointment not found' });
//     }

//     return res.status(200).json({
//       message: 'Appointment updated successfully',
//       data: result,
//     });
//   } catch (error) {
//     console.error('Error in controller:', error);
//     return res.status(500).json({
//       message: 'Error updating appointment',
//       error: error.message,
//     });
//   }
// };


// const uploadDocument = async (req, res) => {
//   try {
//     const file = req.file;
//     const { appointmentId, type } = req.body;

//     if (!file) return res.status(400).json({ message: 'No file uploaded' });
//     if (!['doctor', 'patient'].includes(type)) {
//       return res.status(400).json({ message: 'Invalid type' });
//     }
//     if (!appointmentId) {
//       return res.status(400).json({ message: 'Missing appointmentId' });
//     }

//     const result = await billingService.uploadDocument(file, type, appointmentId);
//     res.status(201).json({ message: 'File uploaded and saved to vcappointment', data: result });
//   } catch (error) {
//     res.status(500).json({ message: 'Error uploading document', error: error.message });
//   }
// };







// exports.getDocumentByType = (req, res) => {
//   const { appointmentId, type, filename } = req.query;

//   if (!appointmentId || !type || !filename) {
//     return res.status(400).json({ error: 'Missing required query parameters.' });
//   }

//   const filePath = path.join(__dirname, '..', 'documents', appointmentId, type, filename);

//   // Check if file exists
//   if (!fs.existsSync(filePath)) {
//     return res.status(404).json({ error: 'File not found.' });
//   }

//   // Optional: Check MIME type
//   const mimeType = mime.lookup(filePath);
//   if (mimeType !== 'application/json') {
//     return res.status(400).json({ error: 'Invalid file type. Expected a JSON document.' });
//   }

//   // Optional: Check file content to avoid accidental Postman collections
//   const fileContent = fs.readFileSync(filePath, 'utf-8');
//   try {
//     const json = JSON.parse(fileContent);
//     if (json.info && json.info.schema && json.info.schema.includes('postman.com')) {
//       return res.status(400).json({ error: 'This file appears to be a Postman collection, not a medical document.' });
//     }
//   } catch (err) {
//     return res.status(500).json({ error: 'Failed to parse JSON file.' });
//   }

//   // Send the actual JSON file
//   res.setHeader('Content-Type', 'application/json');
//   res.send(fileContent);
// };

module.exports = { fetchCharges, fetchChargeCategories, fetchChargeSubCategories, fetchTPAList, createPackage, fetchPackageByName, fetchPackages, createAdvanceMaster, fetchAdvanceMaster, updatePackageItemById, updatePackage, updateAdvanceMasterById, updateAdvanceMaster, deletePackageItemById, fetchPackageInstallmentMaster, getVCUrls, getVcAppointmentsByAppointmentId, updateVcAppointment, createCharge, updateCharge, fetchAllCharges };
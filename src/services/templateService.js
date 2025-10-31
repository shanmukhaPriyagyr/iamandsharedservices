const templateRepository = require('../repositories/templateRepository'); // Adjust the path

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
  const createTemplate = async (requests) => {
    return await templateRepository.createTemplate(requests);
};

  
  const fetchTemplateByName = async (template_name, hospital_id, unit_id) => {
    try {
      const templateName = await templateRepository.fetchTemplateByName(template_name, hospital_id, unit_id);
      return templateName; // Return the single charge object
    } catch (error) {
      console.error('Error in service layer:', error.message);
      throw error;
    }
  }; 
  






  const fetchTemplate = async (hospital_id, unit_id) => {
    try {
      const templateName = await templateRepository.fetchTemplate(hospital_id, unit_id);
      return templateName; // Return the single charge object
    } catch (error) {
      console.error('Error in service layer:', error.message);
      throw error;
    }
  }; 


module.exports = { createTemplate, fetchTemplateByName, fetchTemplate };
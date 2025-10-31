const db = require('../models');
const TemplateList = db.TemplateList;
const TemplateListItems = db.TemplateListItems;

const createTemplate = async (requests) => { 
  try {
      if (!Array.isArray(requests) || requests.length === 0) {
          throw new Error("Requests array is required and cannot be empty");
      }

      let allCreatedRecords = [];

      for (const request of requests) {
          const {
              hospital_id, unit_id, department_name, doctor_id, doctor_name, template_name, is_active, status, items
          } = request;

          if (!Array.isArray(items) || items.length === 0) {
              throw new Error("Items array is required and cannot be empty in each request");
          }
          
          // Create the TemplateList record
          const createdTemplate = await TemplateList.create({
              hospital_id, unit_id, department_name, doctor_id, doctor_name, template_name, is_active, status
          });

          // Prepare bulk insert data for TemplateListItems
          const itemsData = items.map(item => {
              const { module_name, item_id, item_name, uom, dosage, dosage_unit, duration, duration_unit, total_quantity, route, sequence, food_relation, dep_id, dep_name, sub_department_id, sub_department_name, investigation_id, investigation_name, is_active, status } = item;

              if (!module_name || !item_name) {
                  throw new Error("All fields in items are required and cannot be null or undefined");
              }
              return {
                  hospital_id,
                  unit_id,
                  department_name,
                  doctor_id,
                  doctor_name,
                  module_name,
                  template_name,
                  item_id,
                  item_name,
                  uom,
                  dosage,
                  dosage_unit,
                  duration,
                  duration_unit,
                  total_quantity,
                  route,
                  sequence,
                  food_relation,
                  dep_id,
                  dep_name,
                  sub_department_id,
                  sub_department_name,
                  investigation_id,
                  investigation_name,
                  is_active,
                  status
              };
          });

          console.log("Creating multiple TemplateListItems with:", itemsData);

          // Bulk insert all items at once
          const createdRecords = await TemplateListItems.bulkCreate(itemsData);

          allCreatedRecords.push({ TemplateList: createdTemplate, TemplateListItems: createdRecords });
      }

      return { success: true, result: allCreatedRecords };
  } catch (error) {
      console.error('Error in createTemplate:', error.message);
      throw new Error(error.message);
  }
};










  const fetchTemplateByName = async (template_name, hospital_id, unit_id) => {
    try {
      
      const templateName = await TemplateListItems.findAll({
        where: {
          template_name : template_name,
          hospital_id : hospital_id,
          unit_id : unit_id,
        },
      }

      );
  
      
      return templateName;
    } catch (error) {
      console.error('Error in fetching template:', error.message);
      throw error;
    }
  };


  
  const fetchTemplate = async (hospital_id, unit_id) => {
    try {
      
      const templateName = await TemplateList.findAll({
        where: {
          hospital_id : hospital_id,
          unit_id : unit_id,
        },
      }

      );
  
      
      return templateName;
    } catch (error) {
      console.error('Error in fetching template:', error.message);
      throw error;
    }
  };




module.exports = { createTemplate, fetchTemplateByName, fetchTemplate };
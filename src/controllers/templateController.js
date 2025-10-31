const templateService = require('../services/templateService'); // Adjust the path

  const createTemplate = async (req, res) => {
    try {
        const { requests } = req.body;

        if (!requests || !Array.isArray(requests) || requests.length === 0) {
            return res.status(400).json({ success: false, message: "Requests array is required" });
        }

        for (const request of requests) {
            if (!Array.isArray(request.items) || request.items.length === 0) {
                return res.status(400).json({ success: false, message: "Items array is required in each request" });
            }
            // for (const item of request.items) {
            //     const requiredFields = ['module_name', 'item_name', 'uom', 'dosage', 'dose', 'no_of_days', 'toatl_quantity', 'route'];
            //     for (const field of requiredFields) {
            //         if (!item[field]) {
            //             return res.status(400).json({
            //                 success: false,
            //                 message: `${field} is required in items`,
            //             });
            //         }
            //     }
            // }
        }

        const result = await templateService.createTemplate(requests);
        res.status(200).json(result);
    } catch (error) {
        console.error("Error in createTemplate controller:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

const fetchTemplateByName = async (req, res, next) => {
  try {
    const { template_name, hospital_id, unit_id } = req.query;
  
      if (!template_name || !hospital_id || !unit_id) {
        return res
          .status(400)
          .json({ message: 'Bad Request: template_name, hospital_id, unit_id is required.' });
      }
    const templateName = await templateService.fetchTemplateByName(template_name, hospital_id, unit_id);
    if (templateName) {
      res.json(templateName); // Directly return the charge object
    } else {
      res.status(404).json({ message: 'No Template name found.' });
    }
  } catch (error) {
    next(error);
  }
};



const fetchTemplate = async (req, res, next) => {
  try {
    const { hospital_id, unit_id } = req.query;
  
      if (!hospital_id || !unit_id) {
        return res
          .status(400)
          .json({ message: 'Bad Request: hospital_id, unit_id is required.' });
      }
    const templateName = await templateService.fetchTemplate(hospital_id, unit_id);
    if (templateName) {
      res.json(templateName); // Directly return the charge object
    } else {
      res.status(404).json({ message: 'No Template name found.' });
    }
  } catch (error) {
    next(error);
  }
};







module.exports = { createTemplate, fetchTemplateByName, fetchTemplate };
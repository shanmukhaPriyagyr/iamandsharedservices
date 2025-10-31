const express = require('express');
const router = express.Router();
const procedureController = require('../controllers/procedureController'); // Adjust the path
router.get('/fetchProcedureDepartment', procedureController.fetchProcedureDepartment);
router.get('/fetchProcedureName', procedureController.fetchProcedureName);

router.get('/fetchInvestigationDepartment', procedureController.fetchInvestigationDepartment);
router.get('/fetchInvestigationName', procedureController.fetchInvestigationName);



module.exports = router;
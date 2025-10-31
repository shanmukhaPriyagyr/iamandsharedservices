const express = require('express');
const laboratoryController = require('../controllers/laboratoryController');
const router = express.Router();
router.post('/createLaboratoryInvestigation', laboratoryController.createLaboratoryInvestigation);
router.get('/getLaboratoryInvestigation', laboratoryController.getLaboratoryInvestigation);

router.put('/updateLaboratoryInvestigation/:id', laboratoryController.updateLaboratoryInvestigation);
router.delete('/deleteLaboratoryInvestigation/:id', laboratoryController.deleteLaboratoryInvestigation);



router.post('/createLaboratoryTest', laboratoryController.createLaboratoryTest);
router.get('/getLaboratoryTest', laboratoryController.getLaboratoryTest);
router.put('/updateLaboratoryTest/:id', laboratoryController.updateLaboratoryTest);


router.delete('/deleteLaboratoryTest/:id', laboratoryController.deleteLaboratoryTest);





router.post('/createLaboratoryTestParameter', laboratoryController.createLaboratoryTestParameter);

router.get('/getLaboratoryTestParameter', laboratoryController.getLaboratoryTestParameter);

router.put('/updateLaboratoryTestParameter/:id', laboratoryController.updateLaboratoryTestParameter);
router.delete('/deleteLaboratoryTestParameter/:id', laboratoryController.deleteLaboratoryTestParameter);





router.get('/getLaboratoryTestList', laboratoryController.getLaboratoryTestList);
module.exports = router;
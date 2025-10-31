const express = require('express');
const router = express.Router();
const PhysiotherapyController = require('../controllers/PhysiotherapyController');
router.post('/createPhysiotherapyService', PhysiotherapyController.createPhysiotherapyService);
router.get('/fetchPhysiotherapyService', PhysiotherapyController.fetchPhysiotherapyService);


router.post('/createPhysiotherapyCondition', PhysiotherapyController.createPhysiotherapyCondition);



router.get('/fetchPhysiotherapyCondition', PhysiotherapyController.fetchPhysiotherapyCondition);
router.post('/createPhysiotherapyTreatment', PhysiotherapyController.createPhysiotherapyTreatment);
router.get('/fetchPhysiotherapyTreatment', PhysiotherapyController.fetchPhysiotherapyTreatment);



router.post('/createPhysiotherapyExercise', PhysiotherapyController.createPhysiotherapyExercise);




router.get('/fetchPhysiotherapyExercise', PhysiotherapyController.fetchPhysiotherapyExercise);

router.post('/createPhysiotherapyTest', PhysiotherapyController.createPhysiotherapyTest);




router.get('/fetchPhysiotherapyTest', PhysiotherapyController.fetchPhysiotherapyTest);




router.post('/createPhysiotherapyTemplate', PhysiotherapyController.createPhysiotherapyTemplate);




router.get('/fetchPhysiotherapyTemplate', PhysiotherapyController.fetchPhysiotherapyTemplate);



module.exports = router;
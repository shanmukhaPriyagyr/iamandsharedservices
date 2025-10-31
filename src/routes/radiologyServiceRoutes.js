const express = require('express');
const radiologyServiceController = require('../controllers/radiologyServiceController');
const router = express.Router();
router.post('/createRadiologyService', radiologyServiceController.createRadiologyService);
router.get('/getRadiologyService', radiologyServiceController.getRadiologyService);
router.put('/updateRadiologyService/:id', radiologyServiceController.updateRadiologyService);
router.delete('/deleteRadiologyService/:id', radiologyServiceController.deleteRadiologyService);



router.post('/createRadiologyServiceScheduling', radiologyServiceController.createRadiologyServiceScheduling);
router.get('/fetchRadiologyServiceSchedulingByService', radiologyServiceController.fetchRadiologyServiceSchedulingByService);
router.get('/fetchRadiologyServiceScheduling', radiologyServiceController.fetchRadiologyServiceScheduling);


router.post('/createRadiologyResultTemplate', radiologyServiceController.createRadiologyResultTemplate);
router.get('/getRadiologyResultTemplate', radiologyServiceController.getRadiologyResultTemplate); 

router.put('/updateRadiologyResultTemplate/:id', radiologyServiceController.updateRadiologyResultTemplate);


router.delete('/deleteRadiologyResultTemplate/:id', radiologyServiceController.deleteRadiologyResultTemplate);
router.get('/getRadiologyServiceList', radiologyServiceController.getRadiologyServiceList);







module.exports = router;
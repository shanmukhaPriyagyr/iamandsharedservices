const express = require('express');
const router = express.Router();
const templateController = require('../controllers/templateController');

// router.post('/createPackage', billingController.createPackage);


router.post('/createTemplate', templateController.createTemplate);



router.get('/fetchTemplateByName', templateController.fetchTemplateByName);
router.get('/fetchTemplate', templateController.fetchTemplate);




module.exports = router;
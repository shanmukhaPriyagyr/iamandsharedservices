const express = require('express');
const router = express.Router();
// const upload = require('../middlewares/multer');
const billingController = require('../controllers/billingController'); // Adjust the path
router.post('/createCharge', billingController.createCharge);
router.get('/fetchCharges', billingController.fetchCharges);
router.get('/fetchAllCharges', billingController.fetchAllCharges);
router.put('/updateCharge/:id', billingController.updateCharge);
router.get('/fetchChargeCategories', billingController.fetchChargeCategories);
router.get('/fetchChargeSubCategories', billingController.fetchChargeSubCategories);



router.get('/fetchTPAList', billingController.fetchTPAList);

// router.post('/createPackage', billingController.createPackage);


router.post('/createPackage', billingController.createPackage);
router.get('/fetchPackageByName', billingController.fetchPackageByName);
router.get('/fetchPackages', billingController.fetchPackages);
router.post('/createAdvanceMaster', billingController.createAdvanceMaster);


router.get('/fetchAdvanceMaster', billingController.fetchAdvanceMaster);

router.put('/updatePackageItemById/:id', billingController.updatePackageItemById);

router.put('/updatePackage/:id', billingController.updatePackage);


router.put('/updateAdvanceMasterById/:id', billingController.updateAdvanceMasterById);



router.put('/updateAdvanceMaster/:id', billingController.updateAdvanceMaster);
router.delete('/deletePackageItemById/:id', billingController.deletePackageItemById);




router.get('/fetchPackageInstallmentMaster', billingController.fetchPackageInstallmentMaster);



router.post('/generatevcurls/:appointment_id', billingController.getVCUrls);



router.get('/getVcAppointmentsByAppointmentId', billingController.getVcAppointmentsByAppointmentId);




router.put('/updateVcAppointment/:appointment_id', billingController.updateVcAppointment);



// router.put(
//     '/updateVcAppointment/:appointment_id',
//     upload.single('upload_session'), // 👈 This handles the video upload
//     billingController.updateVcAppointment
//   );



// router.post('/upload', upload.single('document'), billingController.uploadDocument);


// router.get('/getDocumentByType', billingController.getDocumentByType);















module.exports = router;
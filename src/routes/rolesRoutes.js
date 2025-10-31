const express = require('express');
const roleController = require('../controllers/roleController');
const router = express.Router();

router.post('/createRole', roleController.createRole);

router.get('/fetchRole', roleController.fetchRole);
router.put('/updateRole', roleController.updateRole);



router.delete('/deleteRole', roleController.deleteRole);

module.exports = router;
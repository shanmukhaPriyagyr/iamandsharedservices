const express = require('express');
const storeTypeController = require('../controllers/storeTypeController');

const router = express.Router();

router.post('/', storeTypeController.createStoreType);
router.get('/', storeTypeController.getStoreTypes);
router.get('/:id', storeTypeController.getStoreTypeById);
router.put('/:id', storeTypeController.updateStoreType);
router.delete('/:id', storeTypeController.deleteStoreType);

module.exports = router;

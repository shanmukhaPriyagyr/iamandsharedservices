const express = require('express');
const StoreController = require('../controllers/storeController');

const router = express.Router();

router.post('/', StoreController.createStore);
router.get('/', StoreController.getStores);
router.get('/:id', StoreController.getStoreById);
router.put('/:id', StoreController.updateStore);
router.delete('/:id', StoreController.deleteStore);

module.exports = router;

const express = require('express');
const inventoryControlController = require('../controllers/inventoryControlController');

const router = express.Router();

router.post('/', inventoryControlController.createInventoryControl);
router.get('/', inventoryControlController.getInventoryControls);
router.get('/:id', inventoryControlController.getInventoryControlById);
router.put('/:id', inventoryControlController.updateInventoryControl);
router.delete('/:id', inventoryControlController.deleteInventoryControl);

module.exports = router;

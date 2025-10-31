const express = require('express');
const itemCategoryController = require('../controllers/itemCategoryController');

const router = express.Router();

router.post('/', itemCategoryController.createItemCategory);
router.get('/', itemCategoryController.getItemCategories);
router.get('/:id', itemCategoryController.getItemCategoryById);
router.put('/:id', itemCategoryController.updateItemCategory);
router.delete('/:id', itemCategoryController.deleteItemCategory);

module.exports = router;

const express = require('express');
const itemSubCategoryController = require('../controllers/itemSubCategoryController');

const router = express.Router();

router.post('/', itemSubCategoryController.createItemSubCategory);
router.get('/', itemSubCategoryController.getItemSubCategories);
router.get('/:id', itemSubCategoryController.getItemSubCategoryById);
router.put('/:id', itemSubCategoryController.updateItemSubCategory);
router.delete('/:id', itemSubCategoryController.deleteItemSubCategory);

module.exports = router;

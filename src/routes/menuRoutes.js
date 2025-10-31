const express = require('express');
const menuController = require('../controllers/menuController');

const router = express.Router();

router.post('/', menuController.createMenu);           // Create a new menu
router.get('/', menuController.getMenus);              // Get all menus
router.get('/:id', menuController.getMenuById);        // Get a specific menu by ID
router.put('/:id', menuController.updateMenu);         // Update a menu by ID
router.delete('/:id', menuController.deleteMenu);      // Delete a menu by ID

module.exports = router;

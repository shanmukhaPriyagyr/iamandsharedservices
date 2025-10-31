const express = require('express');
const subMenuController = require('../controllers/subMenuController');

const router = express.Router();

router.post('/', subMenuController.createSubMenu);           // Create a new submenu
router.get('/', subMenuController.getSubMenus);              // Get all submenus
router.get('/:id', subMenuController.getSubMenuById);        // Get a specific submenu by ID
router.put('/:id', subMenuController.updateSubMenu);         // Update a submenu by ID
router.delete('/:id', subMenuController.deleteSubMenu);      // Delete a submenu by ID

module.exports = router;

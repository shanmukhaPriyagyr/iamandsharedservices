const express = require('express');
const screenController = require('../controllers/screenController');

const router = express.Router();

router.post('/', screenController.createScreen);           // Create a new screen
router.get('/', screenController.getScreens);              // Get all screens
router.get('/:id', screenController.getScreenById);        // Get a specific screen by ID
router.put('/:id', screenController.updateScreen);         // Update a screen by ID
router.delete('/:id', screenController.deleteScreen);      // Delete a screen by ID

module.exports = router;

const express = require('express');
const groupController = require('../controllers/groupController');

const router = express.Router();

router.post('/', groupController.createGroup);          // Create a new group
router.get('/', groupController.getGroups);             // Get all Groups
router.get('/:id', groupController.getGroupById);       // Get a specific group by ID
router.put('/:id', groupController.updateGroup);        // Update a group by ID
router.delete('/:id', groupController.deleteGroup);     // Delete a group by ID

module.exports = router;

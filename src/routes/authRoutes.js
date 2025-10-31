const express = require('express');
const { login, staffByMobileNumber, generateToken } = require('../controllers/authController');
const router = express.Router();

router.post('/login', login);
router.post('/staffByMobileNumber', staffByMobileNumber);
router.post('/generateToken', generateToken);

module.exports = router;

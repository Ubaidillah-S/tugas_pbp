// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Route untuk register
router.post('/register', authController.register);

// Route untuk login
router.post('/login', authController.login);

// Route untuk mengecek siapa user yang sedang login (opsional)
const verifyToken = require('../middleware/verifyToken');
router.get('/me', verifyToken, authController.getProfile);

module.exports = router;

const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { auth } = require('../middleware/auth');

// Публичные маршруты
router.post('/register', authController.register);
router.post('/login', authController.login);

// Защищённые маршруты
router.post('/logout', auth, authController.logout);
router.get('/me', auth, authController.getProfile);
router.put('/me', auth, authController.updateProfile);

module.exports = router;

const express = require('express');
const router = express.Router();
const authController = require('../controllers/usuarioController');

router.post('/login', authController.login);

module.exports = router;

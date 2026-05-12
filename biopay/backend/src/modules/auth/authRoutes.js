const express = require('express');
const { registerHandler, loginHandler } = require('./authController');

const router = express.Router();

router.post('/register', registerHandler);
router.post('/login', loginHandler);

module.exports = { authRoutes: router };

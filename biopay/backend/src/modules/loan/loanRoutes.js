const express = require('express');
const { authMiddleware } = require('../../middleware/authMiddleware');
const { createLoanHandler, acceptLoanHandler } = require('./loanController');

const router = express.Router();

router.post('/loan/create', authMiddleware, createLoanHandler);
router.post('/loan/accept', authMiddleware, acceptLoanHandler);

module.exports = { loanRoutes: router };

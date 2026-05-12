const express = require('express');
const { authMiddleware } = require('../../middleware/authMiddleware');
const { balanceHandler, sendHandler, transactionsHandler } = require('./walletController');

const router = express.Router();

router.get('/wallet/balance', authMiddleware, balanceHandler);
router.post('/wallet/send', authMiddleware, sendHandler);
router.get('/wallet/transactions', authMiddleware, transactionsHandler);

module.exports = { walletRoutes: router };

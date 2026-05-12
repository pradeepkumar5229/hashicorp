const { getBalance, sendMoney, getTransactions } = require('./walletService');

async function balanceHandler(req, res, next) {
  try {
    const result = await getBalance(req.user.userId);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

async function sendHandler(req, res, next) {
  try {
    const result = await sendMoney(req.user.userId, req.body);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

async function transactionsHandler(req, res, next) {
  try {
    const result = await getTransactions(req.user.userId);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

module.exports = { balanceHandler, sendHandler, transactionsHandler };

const { HttpError } = require('../../utils/httpError');
const { createUpiTransfer } = require('./razorpayService');
const {
  getWalletByUserId,
  getWalletByUpiId,
  transferBalance,
  insertTransaction,
  listTransactionsByUser,
} = require('./walletRepository');

async function getBalance(userId) {
  const wallet = await getWalletByUserId(userId);
  if (!wallet) {
    throw new HttpError(404, 'Wallet not found');
  }

  return { balance: wallet.balance };
}

async function sendMoney(userId, payload) {
  const { receiverUpiId, amount, note } = payload;
  if (!receiverUpiId || !amount) {
    throw new HttpError(400, 'receiverUpiId and amount are required');
  }

  if (Number(amount) <= 0) {
    throw new HttpError(400, 'amount must be greater than zero');
  }

  const senderWallet = await getWalletByUserId(userId);
  const receiverWallet = await getWalletByUpiId(receiverUpiId);

  if (!senderWallet || !receiverWallet) {
    throw new HttpError(404, 'Sender or receiver wallet not found');
  }

  if (senderWallet.id === receiverWallet.id) {
    throw new HttpError(400, 'Cannot transfer to your own wallet');
  }

  if (senderWallet.balance < Number(amount)) {
    throw new HttpError(400, 'Insufficient wallet balance');
  }

  const payment = await createUpiTransfer({ amount: Number(amount), note });

  await transferBalance({
    senderWalletId: senderWallet.id,
    receiverWalletId: receiverWallet.id,
    amount: Number(amount),
  });

  const transactionId = await insertTransaction({
    senderWalletId: senderWallet.id,
    receiverWalletId: receiverWallet.id,
    amount: Number(amount),
    note,
    status: payment.status,
    providerRef: payment.providerRef,
  });

  return { transactionId, payment };
}

async function getTransactions(userId) {
  const transactions = await listTransactionsByUser(userId);
  return { transactions };
}

module.exports = { getBalance, sendMoney, getTransactions };

const { v4: uuidv4 } = require('uuid');
const { initDb } = require('../../config/db');

async function createWalletForUser(userId, openingBalance = 0) {
  const db = await initDb();
  await db.run('INSERT INTO wallets (id, user_id, balance) VALUES (?, ?, ?)', [uuidv4(), userId, openingBalance]);
}

async function getWalletByUserId(userId) {
  const db = await initDb();
  return db.get('SELECT * FROM wallets WHERE user_id = ?', [userId]);
}

async function getWalletByUpiId(upiId) {
  const db = await initDb();
  return db.get(
    `SELECT wallets.* FROM wallets
     JOIN users ON users.id = wallets.user_id
     WHERE users.upi_id = ?`,
    [upiId]
  );
}

async function transferBalance({ senderWalletId, receiverWalletId, amount }) {
  const db = await initDb();
  await db.run('BEGIN');
  try {
    await db.run('UPDATE wallets SET balance = balance - ? WHERE id = ?', [amount, senderWalletId]);
    await db.run('UPDATE wallets SET balance = balance + ? WHERE id = ?', [amount, receiverWalletId]);
    await db.run('COMMIT');
  } catch (error) {
    await db.run('ROLLBACK');
    throw error;
  }
}

async function insertTransaction(txn) {
  const db = await initDb();
  const id = uuidv4();
  await db.run(
    `INSERT INTO transactions (id, sender_wallet_id, receiver_wallet_id, amount, note, status, provider_ref)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [id, txn.senderWalletId, txn.receiverWalletId, txn.amount, txn.note, txn.status, txn.providerRef]
  );
  return id;
}

async function listTransactionsByUser(userId) {
  const db = await initDb();
  return db.all(
    `SELECT t.id, t.amount, t.note, t.status, t.provider_ref, t.created_at,
            su.upi_id AS sender_upi, ru.upi_id AS receiver_upi
     FROM transactions t
     JOIN wallets sw ON t.sender_wallet_id = sw.id
     JOIN users su ON su.id = sw.user_id
     JOIN wallets rw ON t.receiver_wallet_id = rw.id
     JOIN users ru ON ru.id = rw.user_id
     WHERE sw.user_id = ? OR rw.user_id = ?
     ORDER BY t.created_at DESC`,
    [userId, userId]
  );
}

module.exports = {
  createWalletForUser,
  getWalletByUserId,
  getWalletByUpiId,
  transferBalance,
  insertTransaction,
  listTransactionsByUser,
};

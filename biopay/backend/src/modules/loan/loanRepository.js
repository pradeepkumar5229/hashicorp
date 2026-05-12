const { v4: uuidv4 } = require('uuid');
const { initDb } = require('../../config/db');

async function createLoan(loan) {
  const db = await initDb();
  const id = uuidv4();
  await db.run(
    `INSERT INTO loans (id, lender_user_id, borrower_user_id, amount, purpose, terms, status)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [id, loan.lenderUserId, loan.borrowerUserId, loan.amount, loan.purpose, loan.terms, 'PENDING']
  );
  return id;
}

async function getLoanById(loanId) {
  const db = await initDb();
  return db.get('SELECT * FROM loans WHERE id = ?', [loanId]);
}

async function markLoanAccepted(loanId) {
  const db = await initDb();
  await db.run(
    `UPDATE loans SET status = 'ACCEPTED', accepted_at = CURRENT_TIMESTAMP WHERE id = ?`,
    [loanId]
  );
}

async function getUserByUpiId(upiId) {
  const db = await initDb();
  return db.get('SELECT id, upi_id FROM users WHERE upi_id = ?', [upiId]);
}

module.exports = { createLoan, getLoanById, markLoanAccepted, getUserByUpiId };

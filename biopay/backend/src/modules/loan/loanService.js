const { HttpError } = require('../../utils/httpError');
const { createLoan, getLoanById, markLoanAccepted, getUserByUpiId } = require('./loanRepository');

async function createPromissoryNote(userId, payload) {
  const { borrowerUpiId, amount, purpose, terms } = payload;

  if (!borrowerUpiId || !amount) {
    throw new HttpError(400, 'borrowerUpiId and amount are required');
  }

  const borrower = await getUserByUpiId(borrowerUpiId);
  if (!borrower) {
    throw new HttpError(404, 'Borrower not found with given UPI ID');
  }

  if (borrower.id === userId) {
    throw new HttpError(400, 'Lender and borrower cannot be same user');
  }

  const loanId = await createLoan({
    lenderUserId: userId,
    borrowerUserId: borrower.id,
    amount: Number(amount),
    purpose,
    terms,
  });

  return { loanId, status: 'PENDING' };
}

async function acceptLoan(userId, payload) {
  const { loanId } = payload;
  if (!loanId) {
    throw new HttpError(400, 'loanId is required');
  }

  const loan = await getLoanById(loanId);
  if (!loan) {
    throw new HttpError(404, 'Loan not found');
  }

  if (loan.borrower_user_id !== userId) {
    throw new HttpError(403, 'Only borrower can accept this loan');
  }

  if (loan.status !== 'PENDING') {
    throw new HttpError(400, 'Loan is not pending anymore');
  }

  await markLoanAccepted(loanId);
  return { loanId, status: 'ACCEPTED' };
}

module.exports = { createPromissoryNote, acceptLoan };

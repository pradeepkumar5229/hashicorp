const { createPromissoryNote, acceptLoan } = require('./loanService');

async function createLoanHandler(req, res, next) {
  try {
    const result = await createPromissoryNote(req.user.userId, req.body);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
}

async function acceptLoanHandler(req, res, next) {
  try {
    const result = await acceptLoan(req.user.userId, req.body);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

module.exports = { createLoanHandler, acceptLoanHandler };

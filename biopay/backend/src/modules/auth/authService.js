const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const { HttpError } = require('../../utils/httpError');
const { createUser, getUserByEmail } = require('./authRepository');
const { createWalletForUser } = require('../wallet/walletRepository');

async function register(payload) {
  const { fullName, email, upiId, password } = payload;

  if (!fullName || !email || !upiId || !password) {
    throw new HttpError(400, 'fullName, email, upiId and password are required');
  }

  const existing = await getUserByEmail(email);
  if (existing) {
    throw new HttpError(409, 'Email already registered');
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const userId = uuidv4();

  await createUser({ id: userId, fullName, email, upiId, passwordHash });
  await createWalletForUser(userId, 10000);

  const token = jwt.sign({ userId, email }, process.env.JWT_SECRET, { expiresIn: '12h' });
  return { token, userId, email };
}

async function login(payload) {
  const { email, password } = payload;
  if (!email || !password) {
    throw new HttpError(400, 'email and password are required');
  }

  const user = await getUserByEmail(email);
  if (!user) {
    throw new HttpError(401, 'Invalid credentials');
  }

  const isPasswordValid = await bcrypt.compare(password, user.password_hash);
  if (!isPasswordValid) {
    throw new HttpError(401, 'Invalid credentials');
  }

  const token = jwt.sign({ userId: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '12h' });
  return { token, userId: user.id, email: user.email };
}

module.exports = { register, login };

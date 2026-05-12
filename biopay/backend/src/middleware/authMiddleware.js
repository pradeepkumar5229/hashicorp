const jwt = require('jsonwebtoken');
const { HttpError } = require('../utils/httpError');

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return next(new HttpError(401, 'Missing or invalid authorization token'));
  }

  try {
    const token = authHeader.split(' ')[1];
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;
    next();
  } catch (error) {
    next(new HttpError(401, 'Token is invalid or expired'));
  }
}

module.exports = { authMiddleware };

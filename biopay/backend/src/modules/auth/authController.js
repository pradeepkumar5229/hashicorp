const { register, login } = require('./authService');

async function registerHandler(req, res, next) {
  try {
    const result = await register(req.body);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
}

async function loginHandler(req, res, next) {
  try {
    const result = await login(req.body);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

module.exports = { registerHandler, loginHandler };

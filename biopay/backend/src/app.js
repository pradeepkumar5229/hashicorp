require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initDb } = require('./config/db');
const { authRoutes } = require('./modules/auth/authRoutes');
const { walletRoutes } = require('./modules/wallet/walletRoutes');
const { loanRoutes } = require('./modules/loan/loanRoutes');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use(authRoutes);
app.use(walletRoutes);
app.use(loanRoutes);

app.use(errorHandler);

async function bootstrap() {
  await initDb();
}

module.exports = { app, bootstrap };

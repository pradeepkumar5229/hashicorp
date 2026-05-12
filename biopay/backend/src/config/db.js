const path = require('path');
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

let db;

async function initDb() {
  if (db) return db;

  db = await open({
    filename: path.resolve(__dirname, '..', '..', 'biopay.db'),
    driver: sqlite3.Database,
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      upi_id TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS wallets (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL UNIQUE,
      balance REAL NOT NULL DEFAULT 0,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS transactions (
      id TEXT PRIMARY KEY,
      sender_wallet_id TEXT NOT NULL,
      receiver_wallet_id TEXT NOT NULL,
      amount REAL NOT NULL,
      note TEXT,
      status TEXT NOT NULL,
      provider_ref TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(sender_wallet_id) REFERENCES wallets(id),
      FOREIGN KEY(receiver_wallet_id) REFERENCES wallets(id)
    );

    CREATE TABLE IF NOT EXISTS loans (
      id TEXT PRIMARY KEY,
      lender_user_id TEXT NOT NULL,
      borrower_user_id TEXT NOT NULL,
      amount REAL NOT NULL,
      purpose TEXT,
      terms TEXT,
      status TEXT NOT NULL,
      accepted_at TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(lender_user_id) REFERENCES users(id),
      FOREIGN KEY(borrower_user_id) REFERENCES users(id)
    );
  `);

  return db;
}

module.exports = { initDb };

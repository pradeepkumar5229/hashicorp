const { initDb } = require('../../config/db');

async function createUser(user) {
  const db = await initDb();
  await db.run(
    `INSERT INTO users (id, full_name, email, upi_id, password_hash) VALUES (?, ?, ?, ?, ?)`,
    [user.id, user.fullName, user.email, user.upiId, user.passwordHash]
  );
}

async function getUserByEmail(email) {
  const db = await initDb();
  return db.get(`SELECT * FROM users WHERE email = ?`, [email]);
}

async function getUserById(id) {
  const db = await initDb();
  return db.get(`SELECT id, full_name, email, upi_id, created_at FROM users WHERE id = ?`, [id]);
}

module.exports = { createUser, getUserByEmail, getUserById };

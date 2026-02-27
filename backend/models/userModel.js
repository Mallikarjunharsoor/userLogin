const db = require("../config/db");

const createUser = async ({ username, email, passwordHash }) => {
  const [result] = await db.execute(
    "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
    [username, email, passwordHash]
  );

  return {
    id: result.insertId,
    username,
    email
  };
};

const getUserByEmail = async (email) => {
  const [rows] = await db.execute(
    "SELECT id, username, email, password FROM users WHERE email = ?",
    [email]
  );
  return rows[0] || null;
};

const getUserById = async (id) => {
  const [rows] = await db.execute(
    "SELECT id, username, email, created_at FROM users WHERE id = ?",
    [id]
  );
  return rows[0] || null;
};

module.exports = {
  createUser,
  getUserByEmail,
  getUserById
};


import pool from "../../config/database.js";

export const findUserByEmail = async (email) => {
  const [rows] = await pool.execute(
    `SELECT id, name, email, address, password_hash, role
     FROM users WHERE email = ? LIMIT 1`,
    [email]
  );
  return rows[0] || null;
};

export const findUserById = async (id) => {
  const [rows] = await pool.execute(
    `SELECT id, name, email, address, role, created_at
     FROM users WHERE id = ? LIMIT 1`,
    [id]
  );
  return rows[0] || null;
};

export const createUser = async ({
  name, email, address, passwordHash
}) => {
  const [result] = await pool.execute(
    `INSERT INTO users (name, email, address, password_hash, role)
     VALUES (?, ?, ?, ?, 'user')`,
    [name, email, address, passwordHash]
  );
  return result.insertId;
};

export const updateUserPassword = async (id, passwordHash) => {
  await pool.execute(
    "UPDATE users SET password_hash = ? WHERE id = ?",
    [passwordHash, id]
  );
};

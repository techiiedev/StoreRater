
import pool from "../../config/database.js";

export const getDashboardStats = async () => {
  const [rows] = await pool.query(`
    SELECT
      (SELECT COUNT(*) FROM users) AS totalUsers,
      (SELECT COUNT(*) FROM stores) AS totalStores,
      (SELECT COUNT(*) FROM ratings) AS totalRatings
  `);
  return rows[0];
};

export const findAdminUserByEmail = async (email) => {
  const [rows] = await pool.execute(
    "SELECT id FROM users WHERE email = ? LIMIT 1",
    [email]
  );
  return rows[0] || null;
};

export const insertAdminUser = async ({
  name, email, address, passwordHash, role
}) => {
  const [result] = await pool.execute(
    `INSERT INTO users (name, email, address, password_hash, role)
     VALUES (?, ?, ?, ?, ?)`,
    [name, email, address, passwordHash, role]
  );
  return result.insertId;
};

export const findStoreOwner = async (ownerId) => {
  const [rows] = await pool.execute(
    "SELECT id FROM users WHERE id = ? AND role = 'store_owner'",
    [ownerId]
  );
  return rows[0] || null;
};

export const insertStore = async ({
  ownerUserId, name, email, address
}) => {
  const [result] = await pool.execute(
    `INSERT INTO stores (owner_user_id, name, email, address)
     VALUES (?, ?, ?, ?)`,
    [ownerUserId, name, email, address]
  );
  return result.insertId;
};

export const getUsers = async ({
  name, email, address, role, sortBy, order, limit, offset
}) => {
  const conditions = ["u.role IN ('admin', 'user', 'store_owner')"];
  const params = [];

  if (name) {
    conditions.push("u.name LIKE ?");
    params.push(`%${name}%`);
  }
  if (email) {
    conditions.push("u.email LIKE ?");
    params.push(`%${email}%`);
  }
  if (address) {
    conditions.push("u.address LIKE ?");
    params.push(`%${address}%`);
  }
  if (role) {
    conditions.push("u.role = ?");
    params.push(role);
  }

  const allowedSort = {
    name: "u.name",
    email: "u.email",
    address: "u.address",
    role: "u.role",
    created_at: "u.created_at"
  };

  const sortColumn = allowedSort[sortBy] || "u.created_at";
  const sortOrder = order === "asc" ? "ASC" : "DESC";

  const [rows] = await pool.execute(
    `SELECT u.id, u.name, u.email, u.address, u.role, u.created_at
     FROM users u
     WHERE ${conditions.join(" AND ")}
     ORDER BY ${sortColumn} ${sortOrder}
     LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );

  const [countRows] = await pool.execute(
    `SELECT COUNT(*) AS total
     FROM users u
     WHERE ${conditions.join(" AND ")}`,
    params
  );

  return { users: rows, total: countRows[0].total };
};

export const getUserDetails = async (id) => {
  const [rows] = await pool.execute(
    `SELECT
       u.id, u.name, u.email, u.address, u.role, u.created_at,
       CASE WHEN u.role = 'store_owner' THEN (
         SELECT ROUND(AVG(r.rating), 2)
         FROM stores s
         LEFT JOIN ratings r ON r.store_id = s.id
         WHERE s.owner_user_id = u.id
       ) ELSE NULL END AS averageRating
     FROM users u
     WHERE u.id = ?
     LIMIT 1`,
    [id]
  );
  return rows[0] || null;
};

export const getStores = async ({
  name, email, address, sortBy, order, limit, offset
}) => {
  const conditions = ["1 = 1"];
  const params = [];

  if (name) {
    conditions.push("s.name LIKE ?");
    params.push(`%${name}%`);
  }
  if (email) {
    conditions.push("s.email LIKE ?");
    params.push(`%${email}%`);
  }
  if (address) {
    conditions.push("s.address LIKE ?");
    params.push(`%${address}%`);
  }

  const allowedSort = {
    name: "s.name",
    email: "s.email",
    address: "s.address",
    rating: "averageRating",
    created_at: "s.created_at"
  };

  const sortColumn = allowedSort[sortBy] || "s.created_at";
  const sortOrder = order === "asc" ? "ASC" : "DESC";

  const [rows] = await pool.execute(
    `SELECT
       s.id, s.name, s.email, s.address, s.owner_user_id,
       ROUND(AVG(r.rating), 2) AS averageRating,
       COUNT(r.id) AS totalRatings
     FROM stores s
     LEFT JOIN ratings r ON r.store_id = s.id
     WHERE ${conditions.join(" AND ")}
     GROUP BY s.id
     ORDER BY ${sortColumn} ${sortOrder}
     LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );

  const [countRows] = await pool.execute(
    `SELECT COUNT(*) AS total FROM stores s
     WHERE ${conditions.join(" AND ")}`,
    params
  );

  return { stores: rows, total: countRows[0].total };
};

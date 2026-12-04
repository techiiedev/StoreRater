
import pool from "../../config/database.js";

export const findStoreById = async (storeId) => {
  const [rows] = await pool.execute(
    "SELECT id FROM stores WHERE id = ? LIMIT 1",
    [storeId]
  );
  return rows[0] || null;
};

export const saveRating = async ({ userId, storeId, rating }) => {
  const [result] = await pool.execute(
    `INSERT INTO ratings (user_id, store_id, rating)
     VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE
       rating = VALUES(rating),
       updated_at = CURRENT_TIMESTAMP`,
    [userId, storeId, rating]
  );

  return result;
};

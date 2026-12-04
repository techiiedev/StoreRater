
import pool from "../../config/database.js";

export const getOwnerStores = async (ownerId) => {
  const [rows] = await pool.execute(
    `SELECT
       s.id, s.name, s.email, s.address,
       ROUND(AVG(r.rating), 2) AS averageRating,
       COUNT(r.id) AS totalRatings
     FROM stores s
     LEFT JOIN ratings r ON r.store_id = s.id
     WHERE s.owner_user_id = ?
     GROUP BY s.id
     ORDER BY s.name ASC`,
    [ownerId]
  );

  return rows;
};

export const getOwnerRatedUsers = async (ownerId) => {
  const [rows] = await pool.execute(
    `SELECT
       s.id AS storeId,
       s.name AS storeName,
       u.id AS userId,
       u.name AS userName,
       u.email AS userEmail,
       r.rating,
       r.created_at AS ratedAt,
       r.updated_at AS updatedAt
     FROM stores s
     INNER JOIN ratings r ON r.store_id = s.id
     INNER JOIN users u ON u.id = r.user_id
     WHERE s.owner_user_id = ?
     ORDER BY s.name ASC, r.created_at DESC`,
    [ownerId]
  );

  return rows;
};

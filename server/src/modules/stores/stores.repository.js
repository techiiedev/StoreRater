
import pool from "../../config/database.js";

export const getStores = async ({
  userId, name, address, sortBy, order, limit, offset
}) => {
  const conditions = ["1 = 1"];
  const params = [];

  if (name) {
    conditions.push("s.name LIKE ?");
    params.push(`%${name}%`);
  }

  if (address) {
    conditions.push("s.address LIKE ?");
    params.push(`%${address}%`);
  }

  const allowedSort = {
    name: "s.name",
    address: "s.address",
    rating: "stats.averageRating",
    created_at: "s.created_at"
  };

  const sortColumn = allowedSort[sortBy] || "s.name";
  const sortOrder = order === "desc" ? "DESC" : "ASC";

  const [stores] = await pool.execute(
    `SELECT
       s.id, s.name, s.email, s.address,
       COALESCE(stats.averageRating, 0) AS overallRating,
       COALESCE(stats.totalRatings, 0) AS totalRatings,
       myRating.rating AS userRating
     FROM stores s
     LEFT JOIN (
       SELECT
         store_id,
         ROUND(AVG(rating), 2) AS averageRating,
         COUNT(*) AS totalRatings
       FROM ratings
       GROUP BY store_id
     ) stats ON stats.store_id = s.id
     LEFT JOIN ratings myRating
       ON myRating.store_id = s.id AND myRating.user_id = ?
     WHERE ${conditions.join(" AND ")}
     ORDER BY ${sortColumn} ${sortOrder}
     LIMIT ? OFFSET ?`,
    [userId, ...params, limit, offset]
  );

  const [countRows] = await pool.execute(
    `SELECT COUNT(*) AS total FROM stores s
     WHERE ${conditions.join(" AND ")}`,
    params
  );

  return { stores, total: countRows[0].total };
};

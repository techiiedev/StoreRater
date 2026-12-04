
import mysql from "mysql2/promise";
import { env } from "./env.js";

//MySQL connection pool.
const pool = mysql.createPool({
  host: env.DB_HOST,
  port: env.DB_PORT,
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  database: env.DB_NAME,

  waitForConnections: true,
  connectionLimit: 10,
  maxIdle: 10,
  idleTimeout: 60000,
  queueLimit: 0,

  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
});

// Verifying database
export const verifyDatabaseConnection = async () => {
  let connection;

  try {
    connection = await pool.getConnection();

    await connection.query("SELECT 1");

    console.log("MySQL database connection established.");
  } finally {
    connection?.release();
  }
};

export default pool;

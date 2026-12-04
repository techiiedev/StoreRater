
import app from "./app.js";
import { env } from "./config/env.js";
import pool, {
  verifyDatabaseConnection,
} from "./config/database.js";

let server;

const startServer = async () => {
  try {
    // Verify MySQL before accepting requests.
    await verifyDatabaseConnection();

    server = app.listen(env.PORT, () => {
      console.log("-------------------------------------");
      console.log("       StoreRater API Server");
      console.log("-------------------------------------");
      console.log(`Environment : ${env.NODE_ENV}`);
      console.log(`Port        : ${env.PORT}`);
      console.log(`URL         : http://localhost:${env.PORT}`);
      console.log("Database    : Connected");
      console.log("-------------------------------------");
    });
  } catch (error) {
    console.error("Failed to start StoreRater:", error.message);
    process.exitCode = 1;
    await pool.end();
  }
};

const shutdown = async (signal) => {
  console.log(`\n${signal} received. Shutting down...`);

  try {
    if (server) {
      await new Promise((resolve, reject) => {
        server.close((error) => {
          if (error) reject(error);
          else resolve();
        });
      });
    }

    await pool.end();

    console.log("HTTP server and MySQL pool closed successfully.");
  } catch (error) {
    console.error("Error during shutdown:", error);
    process.exitCode = 1;
  }
};

process.once("SIGINT", () => shutdown("SIGINT"));
process.once("SIGTERM", () => shutdown("SIGTERM"));

startServer();

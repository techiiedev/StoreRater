
import app from "./app.js";
import { env } from "./config/env.js";

const server = app.listen(env.PORT, () => {
  console.log("");
  console.log("       StoreRater API Server :  ");
  console.log(`Environment : ${env.NODE_ENV}`);
  console.log(`Port        : ${env.PORT}`);
  console.log(`URL         : http://localhost:${env.PORT}`);
  console.log();
});

const shutdown = (signal) => {
  console.log(`\n${signal} received. Closing server...`);

  server.close((error) => {
    if (error) {
      console.error("Error during shutdown:", error);
      process.exitCode = 1;
      return;
    }

    console.log("Server closed successfully.");
  });
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

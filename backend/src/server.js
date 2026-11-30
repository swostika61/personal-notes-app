// This file starts the backend server.
import app from "./app.js";
import { config } from "./config/config.js";
import { prepareDatabase } from "./database/database.js";

const startServer = async () => {
  // Make sure the notes table exists before the backend takes requests.
  await prepareDatabase();

  // 0.0.0.0 means listen on every network address.
  // A container needs this, so other containers can reach the backend.
  app.listen(config.port, "0.0.0.0", () => {
    console.log(`Backend running on port ${config.port}`);
  });
};

startServer().catch((error) => {
  console.error("Backend could not start. Is PostgreSQL running?", error.message);
  process.exit(1);
});

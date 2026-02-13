import { app } from "./app.js";
import { env } from "./config/env.js";
import { sequelize } from "./config/database.js";
import { setupDatabase } from "./infrastructure/database/setup.js";
import "./infrastructure/models/index.js";

const startServer = async () => {
  await sequelize.authenticate();
  await sequelize.sync();
  await setupDatabase();

  app.listen(env.port, () => {
    console.log(`API running on port ${env.port}`);
  });
};

startServer().catch((error) => {
  console.error("Failed to start server", error);
  process.exit(1);
});

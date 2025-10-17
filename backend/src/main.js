import config from "./config/index.js";
import { sequelize } from "./db/sequelize.js";
import container from "./container.js";
import { createApp } from "./server.js";

async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    const app = createApp(container);
    app.listen(config.PORT, () =>
      console.log(`🚀 Server running on http://localhost:${config.PORT}`)
    );
  } catch (err) {
    console.error("❌ Failed to start:", err);
  }
}

start();

import "dotenv/config";
import app from "./app.js";
import { testConnection, sql } from "./dbConnection.js";

const port = Number(process.env.PORT) || 3001;

(async () => {
  try {
    await testConnection();

    app.listen(port, () => {
      console.log(" Server is ready and listening on port " + port);
    });
  } catch (error) {
    console.log(" Server start failed:", error.message);
    process.exit(1);
  }
})();


process.on("SIGINT", async () => {
  console.log("Closing database connection");
  await sql.end();
  process.exit(0);
});
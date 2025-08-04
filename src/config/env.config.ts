import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

export const env = {
  server_port: process.env.SERVER_PORT || 3000,
  database_url: process.env.DATABASE_URL,
};

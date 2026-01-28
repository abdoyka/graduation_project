//what does this file do? It loads environment variables from a .env file and exports them for use in the application. The .env file should contain variables such as NODE_ENV, PORT, CORS_ORIGIN, and DATABASE_URL.
import "dotenv/config";

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.PORT ?? 4000),
  corsOrigin: process.env.CORS_ORIGIN ?? "http://localhost:3000",
  databaseUrl: process.env.DATABASE_URL,
};

if (!env.databaseUrl) {
  throw new Error("Missing DATABASE_URL in .env");
}

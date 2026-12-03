// Starts the whole app for E2E tests against a throwaway in-memory MongoDB.
// Every setting is passed explicitly, so the tests can never touch the real Atlas database.
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { MongoMemoryServer } from "mongodb-memory-server";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const client = path.join(root, "client");
const mongo = await MongoMemoryServer.create();

const env = {
  ...process.env,
  MONGODB_URI: mongo.getUri("PortfolioE2E"),
  JWT_SECRET: "e2e-only-secret",
  ADMIN_NAME: "Test Admin",
  ADMIN_EMAIL: "admin@e2e.test",
  ADMIN_PASSWORD: "e2e-admin-pass",
  PORT: "3100",
  API_URL: "http://localhost:3100",
};

const seed = spawnSync("node", ["server/seed.js"], { cwd: root, env, stdio: "inherit" });
if (seed.status !== 0) process.exit(1);

const children = [
  spawn("node", ["server.js"], { cwd: root, env, stdio: "inherit" }),
  spawn("node", ["node_modules/vite/bin/vite.js", "--port", "5174", "--strictPort"], { cwd: client, env, stdio: "inherit" }),
];

const stop = async () => {
  children.forEach((child) => child.kill());
  await mongo.stop();
  process.exit(0);
};
process.on("SIGINT", stop);
process.on("SIGTERM", stop);

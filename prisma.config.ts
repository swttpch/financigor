import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "infra/database/prisma/schema.prisma",
  migrations: {
    path: "infra/database/migrations",
    seed: `tsx infra\\database\\prisma\\seed.ts`,
  },
  datasource: {
    url: process.env["DATABASE_URL"],
  },
});

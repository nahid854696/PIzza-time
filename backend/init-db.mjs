import { createClient } from "@libsql/client";
const client = createClient({
  url: "file:local.db",
  authToken: "",
});

const createUsersTable = `
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  fullname TEXT NOT NULL,
  address TEXT,
  number TEXT
);
`;

async function initDB() {
  try {
    await client.execute(createUsersTable);
    console.log("Database initialized successfully");
  } catch (error) {
    console.error("Error initializing database:", error);
  }
}

initDB();
import mysql from "mysql2/promise";

const globalForDb = globalThis;

export const pool =
  globalForDb.__pool ??
  (globalForDb.__pool = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "sonora",
    waitForConnections: true,
    connectionLimit: 10,
  }));

import mysql from "mysql2/promise";
import fs from "fs";

const conn = await mysql.createConnection({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: { minVersion: "TLSv1.2", rejectUnauthorized: true },
  multipleStatements: true,
});

const archivos = [
  "schema.sql",
  "mateo.sql",
  "datos_demo.sql",
  "samuel.sql",
  "samuel_datos.sql",
  "samuel_audio.sql",
];

for (const a of archivos) {
  try {
    await conn.query(fs.readFileSync(`db/${a}`, "utf8"));
    console.log("OK    ", a);
  } catch (e) {
    console.log("ERROR ", a, "->", e.message);
    break;
  }
}

await conn.end();
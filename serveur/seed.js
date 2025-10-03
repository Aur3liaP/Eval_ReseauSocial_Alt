const mysql = require("mysql2/promise");
const fs = require("fs");
const path = require("path");

async function seed() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "reseauSocial-AureliaPIC",
    port: process.env.DB_PORT || "3306",
    multipleStatements: true,
  });

  const [rows] = await connection.query("SELECT COUNT(*) AS count FROM Users");
  if (rows[0].count === 0) {
    const sql = fs.readFileSync(
      path.join(__dirname, "src", "data", "fakedata.sql"),
      "utf-8"
    );
    await connection.query(sql);
    console.log("Seed SQL exécuté !");
  } else {
    console.log("Table Users non vide, seed ignoré.");
  }

  await connection.end();
}

module.exports = seed;

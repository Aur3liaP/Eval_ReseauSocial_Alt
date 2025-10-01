const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "reseauSocial-AureliaPIC",
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Test
pool
  .getConnection()
  .then((connection) => {
    console.log("Connexion MySQL établie");
    connection.release();
  })
  .catch((err) => {
    console.error("Erreur de connexion MySQL:", err.message);
  });

module.exports = pool;

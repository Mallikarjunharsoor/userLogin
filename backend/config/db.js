const mysql = require("mysql2/promise");
const fs = require("fs");
const path = require("path");

const buildSslConfig = () => {
  const shouldRejectUnauthorized =
    process.env.DB_SSL_REJECT_UNAUTHORIZED !== "false";

  const caPath = process.env.DB_SSL_CA_PATH;
  if (!caPath) {
    return { rejectUnauthorized: shouldRejectUnauthorized };
  }

  const resolvedCaPath = path.isAbsolute(caPath)
    ? caPath
    : path.resolve(__dirname, "..", caPath);

  if (!fs.existsSync(resolvedCaPath)) {
    if (shouldRejectUnauthorized) {
      throw new Error(
        `DB SSL CA file not found at ${resolvedCaPath}. Set DB_SSL_CA_PATH correctly or disable strict SSL only for local development.`
      );
    }
    return { rejectUnauthorized: false };
  }

  return {
    ca: fs.readFileSync(resolvedCaPath, "utf8"),
    rejectUnauthorized: shouldRejectUnauthorized
  };
};

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  ssl: buildSslConfig()
});

module.exports = pool;

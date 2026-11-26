// database/setup.js
// Creates the "climatedata" database and builds the empty tables from schema.sql.
// Run with: npm run setup   **(MySQL must be started in XAMPP first)**
// WARNING: this drops the existing tables, so any data in them is deleted.
// Run "npm run load" afterwards to fill the tables again.

const mysql = require('mysql2/promise');
const fs = require('fs');

(async () => {
  // Connect to the local XAMPP MySQL server (default login: root, no password).
  // multipleStatements to send several SQL commands in one query.
  const db = await mysql.createConnection({ host: '127.0.0.1', user: 'root', password: '', multipleStatements: true });

  // Create the database if needed, switch to it, and remove any old tables.
  // Child tables are dropped before "country" because they depend on it (foreign keys).
  await db.query('CREATE DATABASE IF NOT EXISTS climatedata; USE climatedata; DROP TABLE IF EXISTS climate, emission, energy, population, temperature, country;');

  // Build the tables from schema file.
  await db.query(fs.readFileSync(__dirname + '/schema.sql', 'utf8'));
  console.log('schema ready');
  await db.end();  // close the connection
})();
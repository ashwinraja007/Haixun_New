const path = require('path');
require('dotenv').config({ path: path.join(__dirname, 'src', '.env') });
const mysql = require('mysql2');

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306
});

db.query('SELECT service_key, language_code, content1, content2, content3 FROM service_details WHERE service_key = "consolidation"', (err, results) => {
  if (err) {
    console.error('Error fetching details:', err);
  } else {
    console.log('--- Consolidation Details ---');
    console.log(JSON.stringify(results, null, 2));
  }
  process.exit(0);
});

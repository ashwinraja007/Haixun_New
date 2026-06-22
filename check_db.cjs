const path = require('path');
require('dotenv').config({ path: path.join(__dirname, 'src', '.env') });
const mysql = require('mysql2');

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306
});

db.connect((err) => {
  if (err) {
    console.error("Connection failed:", err.message);
    process.exit(1);
  }

  db.query("SELECT id, title, featured_image FROM articles ORDER BY id DESC LIMIT 5", (err, rows) => {
    if (err) {
      console.error("Select failed:", err.message);
    } else {
      console.log("Latest articles in DB:");
      console.table(rows);
    }
    db.end();
    process.exit(0);
  });
});

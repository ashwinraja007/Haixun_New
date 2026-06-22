const path = require('path');
const fs = require('fs');
const mysql = require('mysql2');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '.env') });
if (fs.existsSync(path.join(__dirname, 'src', '.env'))) {
  dotenv.config({ path: path.join(__dirname, 'src', '.env') });
}

console.log('Attempting to connect to Hostinger remote MySQL database:');
console.log('Host:', process.env.DB_HOST);
console.log('User:', process.env.DB_USER);
console.log('Database:', process.env.DB_NAME);
console.log('Port:', process.env.DB_PORT || 3306);

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306
});

const createTableQuery = `
  CREATE TABLE IF NOT EXISTS countries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    country VARCHAR(100) NOT NULL UNIQUE,
    company VARCHAR(100),
    website VARCHAR(255),
    priority INT DEFAULT 10,
    flag VARCHAR(255),
    hide_for VARCHAR(255),
    route VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
`;

const seedDataQuery = `
  INSERT INTO countries (country, company, website, priority, flag, hide_for, route)
  VALUES 
  ('SINGAPORE', 'GGL', 'https://www.ggl.sg', 1, '/sg.svg', NULL, '/'),
  ('SRI LANKA', 'GC', 'https://www.globalconsol.com/sri-lanka/home', 2, '/lk.svg', NULL, NULL),
  ('MYANMAR', 'GC', 'https://www.globalconsol.com/myanmar/home', 3, '/mm.svg', NULL, NULL),
  ('PAKISTAN', 'GC', 'https://www.globalconsol.com/pakistan/home', 5, '/pk.svg', NULL, NULL),
  ('MALAYSIA', 'OECL', 'https://oecl.sg/malaysia', 6, '/my.svg', 'BANGLADESH', NULL),
  ('INDONESIA', 'OECL', 'https://oecl.sg/indonesia', 7, '/id.svg', 'BANGLADESH', NULL),
  ('THAILAND', 'OECL', 'https://oecl.sg/thailand', 8, '/th.svg', 'BANGLADESH', NULL),
  ('INDIA', 'GGL', 'https://gglindia.com', 8, '/in.svg', NULL, NULL),
  ('AUSTRALIA', 'GGL', 'https://www.gglaustralia.com/', 10, '/au.svg', NULL, NULL),
  ('QATAR', 'ONE GLOBAL', 'https://oneglobalqatar.com/', 11, '/qa.svg', NULL, NULL),
  ('USA', 'GGL', 'https://gglusa.us/', 14, '/us.svg', 'MYANMAR', NULL),
  ('UK', 'GGL', 'https://www.ggl.sg/uk', 15, '/gb.svg', NULL, NULL)
  ON DUPLICATE KEY UPDATE 
    company = VALUES(company),
    website = VALUES(website),
    priority = VALUES(priority),
    flag = VALUES(flag),
    hide_for = VALUES(hide_for),
    route = VALUES(route),
    updated_at = CURRENT_TIMESTAMP
`;

db.connect((err) => {
  if (err) {
    console.error('MySQL Connection Error:', err.message);
    process.exit(1);
  }
  console.log('Successfully connected to MySQL database.');

  db.query(createTableQuery, (err) => {
    if (err) {
      console.error('Error creating countries table:', err.message);
      db.end();
      process.exit(1);
    }
    console.log('Countries table verified/created.');

    db.query(seedDataQuery, (err) => {
      if (err) {
        console.error('Error seeding countries data:', err.message);
        db.end();
        process.exit(1);
      }
      console.log('All regional countries seeded and updated successfully.');
      db.end();
      process.exit(0);
    });
  });
});

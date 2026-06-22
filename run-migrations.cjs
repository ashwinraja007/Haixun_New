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

const createHeroTableQuery = `
  CREATE TABLE IF NOT EXISTS home_hero (
    id INT AUTO_INCREMENT PRIMARY KEY,
    language_code VARCHAR(10) NOT NULL,
    slide1_title VARCHAR(255),
    slide1_subtitle TEXT,
    slide1_image VARCHAR(255),
    slide2_title VARCHAR(255),
    slide2_subtitle TEXT,
    slide2_image VARCHAR(255),
    slide3_title VARCHAR(255),
    slide3_subtitle TEXT,
    slide3_image VARCHAR(255),
    video_src VARCHAR(255),
    video_poster VARCHAR(255),
    use_video TINYINT DEFAULT 1,
    cta_text VARCHAR(100),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_lang (language_code)
  )
`;

const insertHeroQuery = `
  INSERT INTO home_hero (
    language_code, slide1_title, slide1_subtitle, slide1_image, 
    slide2_title, slide2_subtitle, slide2_image, 
    slide3_title, slide3_subtitle, slide3_image, 
    video_src, video_poster, use_video, cta_text
  )
  VALUES 
  ('en', 
   'Welcome to Haixun', 
   'Haixun Global Co., Ltd., headquartered in Shenzhen, China, provides end-to-end logistics solutions across sea, land, and air for global trade.', 
   '/oceanfreight.png',
   'LCL Services', 
   'HAIXUN operates its own consolidation services across multiple trade routes, offering flexible schedules, competitive pricing, and full cost transparency.', 
   '/airfreight.png',
   'FCL Services', 
   'With our own fleet of containers and strong carrier partnerships, HAIXUN delivers reliable full container load solutions with optimized cost and efficiency.', 
   '/truck.png',
   '/Hero01.mp4',
   '/hero-poster.jpg',
   1,
   'Contact Us'),
  ('zh', 
   '欢迎来到海迅', 
   '海迅环球有限公司总部位于中国深圳，提供覆盖海运、陆运和空运的一站式物流解决方案，服务全球贸易。', 
   '/oceanfreight.png',
   '拼箱服务（LCL）', 
   '海迅在多条贸易航线上运营自有拼箱服务，提供灵活的船期、有竞争力的价格以及完全透明的费用体系。', 
   '/airfreight.png',
   '整箱服务（FCL）', 
   '凭借自有集装箱设备和强大的船公司合作关系，海迅提供可靠的整箱运输解决方案，实现成本与效率的最优平衡。', 
   '/truck.png',
   '/Hero01.mp4',
   '/hero-poster.jpg',
   1,
   '联系我们')
  ON DUPLICATE KEY UPDATE updated_at = CURRENT_TIMESTAMP
`;

const createAboutPageTableQuery = `
  CREATE TABLE IF NOT EXISTS about_page (
    id INT AUTO_INCREMENT PRIMARY KEY,
    language_code VARCHAR(10) NOT NULL,
    who_we_are VARCHAR(255),
    title VARCHAR(255),
    subtitle VARCHAR(255),
    page_paragraph1 TEXT,
    page_paragraph2 TEXT,
    years_number VARCHAR(50),
    years_of_growth VARCHAR(255),
    image_path VARCHAR(255),
    pattern_path VARCHAR(255),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_lang (language_code)
  )
`;

const insertAboutPageQuery = `
  INSERT INTO about_page (language_code, who_we_are, title, subtitle, page_paragraph1, page_paragraph2, years_number, years_of_growth, image_path, pattern_path)
  VALUES 
  ('en', 
   'Who We Are', 
   'About Haixun Global', 
   '30+ Years of Logistics Excellence', 
   'Haixun Global Shenzhen, leverages over 30 years of expertise in logistics, including sea, land, air transportation, customs declaration, warehousing, and distribution, the Group has expanded its network to regions such as China, India, Malaysia, the UAE, and beyond.', 
   'Established in 2019, Haixun Global Shenzhen upholds the Group\\\'s commitment to integrity, customer satisfaction, and rapid response, ensuring a reliable and customer-focused service experience in China.', 
   '9+', 
   'Years of Growth', 
   '/Dubai.jpg', 
   '/map-pattern.png'),
  ('zh', 
   '我们是谁', 
   '关于海迅环球', 
   '30年以上物流卓越经验', 
   '海迅环球深圳依托超过30年的物流行业经验，业务涵盖海运、陆运、空运、报关、仓储及配送服务。集团业务网络已拓展至中国、印度、马来西亚、阿联酋等多个国家 and 地区，并持续向全球延伸。', 
   '海迅环球深圳成立于2019年，始终秉承集团诚信经营、客户至上及快速响应的核心理念，致力于在中国为客户提供可靠、高效且以客户为中心的物流服务体验。', 
   '9+', 
   '发展年限', 
   '/Dubai.jpg', 
   '/map-pattern.png')
  ON DUPLICATE KEY UPDATE updated_at = CURRENT_TIMESTAMP
`;

console.log('Starting migrations...');

db.query(createHeroTableQuery, (err) => {
  if (err) {
    console.error('Error creating home_hero table:', err);
    process.exit(1);
  }
  console.log('Table home_hero created or already exists.');

  db.query(insertHeroQuery, (err) => {
    if (err) {
      console.error('Error seeding home_hero:', err);
      process.exit(1);
    }
    console.log('Seeded home_hero successfully.');

    db.query(createAboutPageTableQuery, (err) => {
      if (err) {
        console.error('Error creating about_page table:', err);
        process.exit(1);
      }
      console.log('Table about_page created or already exists.');

      db.query(insertAboutPageQuery, (err) => {
        if (err) {
          console.error('Error seeding about_page:', err);
          process.exit(1);
        }
        console.log('Seeded about_page successfully.');
        console.log('Migrations completed successfully!');
        process.exit(0);
      });
    });
  });
});

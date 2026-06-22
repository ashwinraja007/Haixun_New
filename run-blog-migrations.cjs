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

const createArticlesTableQuery = `
  CREATE TABLE IF NOT EXISTS articles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    language_code VARCHAR(10) NOT NULL,
    title VARCHAR(255) NOT NULL,
    subtitle VARCHAR(255),
    content TEXT NOT NULL,
    excerpt TEXT,
    slug VARCHAR(255) NOT NULL,
    featured_image VARCHAR(255),
    published_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_slug_lang (slug, language_code)
  )
`;

const insertArticlesQuery = `
  INSERT INTO articles (language_code, title, subtitle, content, excerpt, slug, featured_image)
  VALUES 
  ('en', 
   'Haixun Global Expands Logistics Network to Middle East', 
   'New regional hub in Dubai to accelerate sea-air transit times.', 
   'We are thrilled to announce the opening of our new regional headquarters in Dubai, UAE. This expansion is a key milestone in our global growth strategy, allowing us to offer faster transshipment, enhanced customs clearance, and seamless sea-air logistics integration. With state-of-the-art warehousing and a dedicated regional operation team, we ensure your cargo moves through the Middle East with zero friction.', 
   'Haixun Global has officially opened its new regional headquarters in Dubai, UAE, connecting major Asian ports with European destinations.', 
   'haixun-global-expands-logistics-network-to-middle-east', 
   '/Dubai.jpg'),
  ('zh', 
   '海迅环球拓展中东物流网络', 
   '迪拜新区域中心缩短海空联运时间', 
   '我们非常荣幸地宣布在阿联酋迪拜启用全新的区域总部。这一业务扩张是海迅全球增长战略的重要里程碑，使我们能够提供更快捷的转运、更优质的报关以及更无缝的海空联运物流整合服务。凭借先进的仓储设施和专业的区域运营团队，我们确保您的货物在穿过中东时实现零阻碍。', 
   '海迅环球正式启用位于阿联酋迪拜的全新区域总部，进一步连接亚洲主要港口与欧洲目的地。', 
   'haixun-global-expands-logistics-network-to-middle-east', 
   '/Dubai.jpg'),
  
  ('en', 
   'The Importance of LCL Consolidation in Modern Trade', 
   'How businesses save costs by optimizing less-than-container-load shipments.', 
   'Less-than-container-load (LCL) shipping is one of the most flexible options for small and medium enterprises. By sharing container space with other shippers, businesses only pay for the exact volume they occupy, minimizing warehousing costs and avoiding the need to wait for a full container load. Haixun Global operates direct LCL consolidation services on key global shipping lanes to ensure reliability and safety.', 
   'In an era of volatile freight rates, LCL consolidation offers a flexible, cost-efficient strategy for global importers and exporters.', 
   'importance-of-lcl-consolidation-in-modern-trade', 
   '/projectcargo.jpg'),
  ('zh', 
   '拼箱整合在现代贸易中的重要性', 
   '企业如何通过优化散货运输来降低成本', 
   '拼箱（LCL）货运是中小型企业最灵活的货运选择之一。通过与其他发货人共享集装箱空间，企业只需支付其占用的确切体积费用，从而降低了仓储成本，并且无需等待凑满整柜。海迅环球在主要的全球航线上运营直接拼箱整合服务，确保货物的安全与准时到达。', 
   '在运费波动的时代，拼箱整合为全球进出口商提供了一种灵活、经济的运输策略。', 
   'importance-of-lcl-consolidation-in-modern-trade', 
   '/projectcargo.jpg')
  ON DUPLICATE KEY UPDATE updated_at = CURRENT_TIMESTAMP
`;

console.log('Starting articles migrations...');

db.query(createArticlesTableQuery, (err) => {
  if (err) {
    console.error('Error creating articles table:', err);
    process.exit(1);
  }
  console.log('Table articles created or already exists.');

  db.query(insertArticlesQuery, (err) => {
    if (err) {
      console.error('Error seeding articles table:', err);
      process.exit(1);
    }
    console.log('Seeded articles table successfully.');
    process.exit(0);
  });
});

import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();

// Middleware to parse JSON with larger payload limits for base64 uploads
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Middleware to allow requests from your React frontend
app.use(cors({
  origin: '*', // Allow all frontend origins
  methods: ['GET', 'POST', 'PUT', 'DELETE']
}));

// Serve uploads folder statically
app.use('/uploads', express.static(path.join(__dirname, '../public/uploads')));

// Middleware to normalize language codes globally (e.g., 'en-US' -> 'en', 'zh-CN' -> 'zh')
app.use((req, res, next) => {
  if (req.query && typeof req.query.lang === 'string') {
    req.query.lang = req.query.lang.split('-')[0].toLowerCase();
  }
  if (req.body && typeof req.body.language_code === 'string') {
    req.body.language_code = req.body.language_code.split('-')[0].toLowerCase();
  }
  if (req.body && typeof req.body.lang === 'string') {
    req.body.lang = req.body.lang.split('-')[0].toLowerCase();
  }
  next();
});

// Image Upload Endpoint (accepts base64 payload)
app.post('/api/upload', (req, res) => {
  const { file, name } = req.body;
  if (!file) {
    return res.status(400).json({ error: 'No file data provided' });
  }

  try {
    const uploadsDir = path.join(__dirname, '../public/uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const matches = file.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      return res.status(400).json({ error: 'Invalid base64 string format' });
    }

    const mimeType = matches[1];
    const base64Data = matches[2];
    const buffer = Buffer.from(base64Data, 'base64');

    const fileExt = mimeType.split('/')[1] || 'png';
    const fileName = `img-${Date.now()}-${Math.floor(Math.random() * 10000)}.${fileExt}`;
    const filePath = path.join(uploadsDir, fileName);

    fs.writeFileSync(filePath, buffer);

    const host = req.get('host');
    const protocol = req.protocol;
    const fileUrl = `${protocol}://${host}/uploads/${fileName}`;

    return res.json({ url: fileUrl });
  } catch (error) {
    console.error('File upload error:', error);
    return res.status(500).json({ error: 'Failed to upload file', details: error.message });
  }
});

// Create the MySQL connection pool using environment variables from .env
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Connect to the database to verify connectivity and initialize tables
db.getConnection((err, connection) => {
  if (err) {
    console.error('Error connecting to the database:', err.message);
    return;
  }
  console.log('Successfully connected to Hostinger MySQL Database!');
  connection.release();

  // Auto-create users table if it doesn't exist
  const createUsersTableQuery = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      email VARCHAR(255) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      first_name VARCHAR(100),
      last_name VARCHAR(100),
      role VARCHAR(50) DEFAULT 'user',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;
  db.query(createUsersTableQuery, (err) => {
    if (err) console.error("Error creating users table:", err.message);
  });

  // Auto-create home_about_section table if it doesn't exist
  const createAboutTableQuery = `
    CREATE TABLE IF NOT EXISTS home_about_section (
      id INT AUTO_INCREMENT PRIMARY KEY,
      language_code VARCHAR(10) NOT NULL,
      who_we_are VARCHAR(255),
      paragraph1 TEXT,
      paragraph2 TEXT,
      know_more_btn VARCHAR(100),
      need_help_text VARCHAR(100),
      phone_number VARCHAR(50),
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      UNIQUE KEY unique_lang (language_code)
    )
  `;
  db.query(createAboutTableQuery, (err) => {
    if (err) console.error("Error creating home_about_section table:", err.message);
  });

  // Auto-create home_services_section table if it doesn't exist
  const createServicesSectionTableQuery = `
    CREATE TABLE IF NOT EXISTS home_services_section (
      id INT AUTO_INCREMENT PRIMARY KEY,
      language_code VARCHAR(10) NOT NULL,
      overline VARCHAR(255),
      title VARCHAR(255),
      subtitle TEXT,
      read_more_text VARCHAR(100),
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      UNIQUE KEY unique_lang (language_code)
    )
  `;
  db.query(createServicesSectionTableQuery, (err) => {
    if (err) {
      console.error("Error creating home_services_section table:", err.message);
    } else {
      // Seed default headers if table is empty
      db.query("SELECT COUNT(*) as count FROM home_services_section", (err, results) => {
        if (!err && results[0].count === 0) {
          const insertHeadersQuery = `
            INSERT INTO home_services_section (language_code, overline, title, subtitle, read_more_text)
            VALUES 
            ('en', 'What We Do', 'Our Services', 'Comprehensive logistics solutions tailored to your needs', 'Read More'),
            ('zh', '我们的服务', '我们的服务', '为您量身定制的综合物流解决方案', '阅读更多')
          `;
          db.query(insertHeadersQuery, (err) => {
            if (err) console.error("Error seeding home_services_section:", err.message);
          });
        }
      });
    }
  });

  // Auto-create home_services_list table if it doesn't exist
  const createServicesListTableQuery = `
    CREATE TABLE IF NOT EXISTS home_services_list (
      id INT AUTO_INCREMENT PRIMARY KEY,
      service_key VARCHAR(50) NOT NULL,
      language_code VARCHAR(10) NOT NULL,
      title VARCHAR(255),
      description TEXT,
      image_path VARCHAR(255),
      link_path VARCHAR(255),
      icon_name VARCHAR(50),
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      UNIQUE KEY unique_service_lang (service_key, language_code)
    )
  `;
  db.query(createServicesListTableQuery, (err) => {
    if (err) {
      console.error("Error creating home_services_list table:", err.message);
    } else {
      // Seed default individual services if table is empty
      db.query("SELECT COUNT(*) as count FROM home_services_list", (err, results) => {
        if (!err && results[0].count === 0) {
          const insertServicesQuery = `
            INSERT INTO home_services_list (service_key, language_code, title, description, image_path, link_path, icon_name)
            VALUES 
            ('lcl', 'en', 'LCL Services', 'HAIXUN operates its own consolidation services on multiple trade routes.', '/fcp.jpg', '/services/lcl', 'Boxes'),
            ('lcl', 'zh', '拼箱服务', '海迅在许多贸易航线上运营自己的拼箱服务。凭借其庞大的拼箱网络，公司能够提供具有竞争力的价格和多种航班选择。', '/fcp.jpg', '/services/lcl', 'Boxes'),
            
            ('fcl', 'en', 'FCL Services', 'HAIXUN owns a fleet of containers, including special equipment.', '/ocean-freight-realistic.jpg', '/services/fcl', 'Ship'),
            ('fcl', 'zh', '整柜服务', '海迅拥有自己的集装箱车队，包括特殊设备，以满足客户的特殊要求，并专注于许多贸易航线。', '/ocean-freight-realistic.jpg', '/services/fcl', 'Ship'),
            
            ('warehousing', 'en', 'Warehouse Management', 'HAIXUN is well equipped to handle the warehousing of various commodities including cold storage.', '/warehouse-realistic.jpg', '/services/warehousing', 'Warehouse'),
            ('warehousing', 'zh', '仓储管理', '海迅具备处理各种商品仓储的能力，包括冷藏仓储。', '/warehouse-realistic.jpg', '/services/warehousing', 'Warehouse'),
            
            ('project-cargo', 'en', 'Project Logistics', 'Specialized handling of oversized, heavy-lift, and complex project cargo.', '/Projectcargofrontbanner.jpg', '/services/project-cargo', 'Package'),
            ('project-cargo', 'zh', '项目物流', '安全及时地处理复杂的大型项目货物。', '/Projectcargofrontbanner.jpg', '/services/project-cargo', 'Package'),
            
            ('air-freight', 'en', 'Air Shipments', 'HAIXUN can provide customized sea-air & air-sea options to meet customer\'s deadline/timeliness and achieve cost savings.', '/Airfrontbannner.png', '/services/air-freight', 'Plane'),
            ('air-freight', 'zh', '空运', '快速可靠的空运解决方案，将您的业务连接 to 全球市场。', '/Airfrontbannner.png', '/services/air-freight', 'Plane'),
            
            ('customs-clearance', 'en', 'Customs Declaration & Inspection', 'As one of the leading custom clearing agents, we ensure that all clearance formalities are done in a smooth.', '/customs.jpg', '/services/customs-clearance', 'FileCheck'),
            ('customs-clearance', 'zh', '报关检验', '顺利高效地完成所有海关手续和检验。', '/customs.jpg', '/services/customs-clearance', 'FileCheck'),
            
            ('import', 'en', 'Import', 'Comprehensive import handling services.', '/cfs-realistic.jpg', '/services/import', 'ArrowDownToLine'),
            ('import', 'zh', '进口服务', '全面的进口处理服务。', '/cfs-realistic.jpg', '/services/import', 'ArrowDownToLine'),
            
            ('consolidation', 'en', 'LCL Consolidation', 'Direct export consolidations to key destinations.', '/lcl-realistic.jpg', '/services/consolidation', 'Boxes'),
            ('consolidation', 'zh', '拼箱整合', '直接出口整合到关键目的地。', '/lcl-realistic.jpg', '/services/consolidation', 'Boxes'),
            
            ('oog-shipments', 'en', 'OOG Shipments - Inter Island Movements', 'Cargo loading, lashing, survey arrangements for out-of-gauge cargo.', '/project-cargo-realistic.jpg', '/services/oog-shipments', 'Container'),
            ('oog-shipments', 'zh', '超规格货物运输 - 岛际运输', '货物装载、捆扎、勘察安排。', '/project-cargo-realistic.jpg', '/services/oog-shipments', 'Container')
          `;
          db.query(insertServicesQuery, (err) => {
            if (err) console.error("Error seeding home_services_list:", err.message);
          });
        }
      });
    }
  });

  // Auto-create home_advantages_section table if it doesn't exist
  const createAdvantagesSectionTableQuery = `
    CREATE TABLE IF NOT EXISTS home_advantages_section (
      id INT AUTO_INCREMENT PRIMARY KEY,
      language_code VARCHAR(10) NOT NULL,
      title VARCHAR(255),
      subtitle TEXT,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      UNIQUE KEY unique_lang (language_code)
    )
  `;
  db.query(createAdvantagesSectionTableQuery, (err) => {
    if (err) {
      console.error("Error creating home_advantages_section table:", err.message);
    } else {
      // Seed default headers if table is empty
      db.query("SELECT COUNT(*) as count FROM home_advantages_section", (err, results) => {
        if (!err && results[0].count === 0) {
          const insertHeadersQuery = `
            INSERT INTO home_advantages_section (language_code, title, subtitle)
            VALUES 
            ('en', 'Our Advantages', 'Delivering excellence through capacity, service, and expertise'),
            ('zh', '我们的优势', '以运力、服务和专业实力提供卓越价值')
          `;
          db.query(insertHeadersQuery, (err) => {
            if (err) console.error("Error seeding home_advantages_section:", err.message);
          });
        }
      });
    }
  });

  // Auto-create home_advantages_list table if it doesn't exist
  const createAdvantagesListTableQuery = `
    CREATE TABLE IF NOT EXISTS home_advantages_list (
      id INT AUTO_INCREMENT PRIMARY KEY,
      advantage_key VARCHAR(50) NOT NULL,
      language_code VARCHAR(10) NOT NULL,
      title VARCHAR(255),
      description TEXT,
      image_path VARCHAR(255),
      icon_name VARCHAR(50),
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      UNIQUE KEY unique_adv_lang (advantage_key, language_code)
    )
  `;
  db.query(createAdvantagesListTableQuery, (err) => {
    if (err) {
      console.error("Error creating home_advantages_list table:", err.message);
    } else {
      // Seed default individual advantages if table is empty
      db.query("SELECT COUNT(*) as count FROM home_advantages_list", (err, results) => {
        if (!err && results[0].count === 0) {
          const insertAdvantagesQuery = `
            INSERT INTO home_advantages_list (advantage_key, language_code, title, description, image_path, icon_name)
            VALUES 
            ('transportation', 'en', 'Transportation Capacity', 'With a registered capital of 50 million yuan, the company has Jiefang, Dongfeng and Isuzu light format transportation vehicles, which are engaged in cargo transportation services all over the country.', '/advantage-transportation.jpg', 'Truck'),
            ('transportation', 'zh', '运输能力', '公司注册资本为五千万元人民币，拥有解放、东风和五十铃等轻型运输车辆，业务覆盖全国范围的货物运输服务。', '/advantage-transportation.jpg', 'Truck'),
            
            ('logistics', 'en', 'Logistics Service', 'The company has advanced information system, which can be seen in the whole process, so that you can master the progress of each business at any time, and strict system prevents errors and accidents.', '/logistics.jpg', 'Ship'),
            ('logistics', 'zh', '物流服务', '公司配备先进的信息化系统，实现全流程可视化管理，客户可随时掌握各项业务进展，严格的管理制度有效防止差错和事故发生。', '/logistics.jpg', 'Ship'),
            
            ('team', 'en', 'Team Personnel', 'The company has a highly competitive operation team, has been engaged in domestic cargo transportation services for many years, and has a rigorous transportation organization team.', '/advantage-team.jpg', 'Users'),
            ('team', 'zh', '团队人员', '公司拥有一支高效且富有竞争力的运营团队，多年从事国内货物运输服务，具备严谨完善的运输组织能力。', '/advantage-team.jpg', 'Users')
          `;
          db.query(insertAdvantagesQuery, (err) => {
            if (err) console.error("Error seeding home_advantages_list:", err.message);
          });
        }
      });
    }
  });

  // Auto-create home_contact_form table if it doesn't exist
  const createContactFormTableQuery = `
    CREATE TABLE IF NOT EXISTS home_contact_form (
      id INT AUTO_INCREMENT PRIMARY KEY,
      language_code VARCHAR(10) NOT NULL,
      send_us_mail VARCHAR(255),
      feel_free_to_write VARCHAR(255),
      logistics_desc TEXT,
      need_any_help VARCHAR(255),
      get_in_touch_with_us VARCHAR(255),
      have_any_question VARCHAR(255),
      write_us_email VARCHAR(255),
      headquarters VARCHAR(255),
      phone_number VARCHAR(50),
      fax_number VARCHAR(50),
      email_address VARCHAR(100),
      hq_address TEXT,
      submit_email VARCHAR(100),
      map_url VARCHAR(500) DEFAULT 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.9747126781313!2d114.11695999999999!3d22.54262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3403f5bf0884ff7b%3A0xda2e416692e764e2!2sZhaoxin%20Huijin%20Plaza!5e0!3m2!1sen!2sin!4v1764335462682!5m2!1sen!2sin',
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      UNIQUE KEY unique_lang (language_code)
    )
  `;
  db.query(createContactFormTableQuery, (err) => {
    if (err) {
      console.error("Error creating home_contact_form table:", err.message);
    } else {
      // Check/Add map_url column to existing table
      db.query(`ALTER TABLE home_contact_form ADD COLUMN map_url VARCHAR(500) DEFAULT 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.9747126781313!2d114.11695999999999!3d22.54262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3403f5bf0884ff7b%3A0xda2e416692e764e2!2sZhaoxin%20Huijin%20Plaza!5e0!3m2!1sen!2sin!4v1764335462682!5m2!1sen!2sin'`, () => {
        // Seed default data if table is empty
        db.query("SELECT COUNT(*) as count FROM home_contact_form", (err, results) => {
          if (!err && results[0].count === 0) {
            const insertContactQuery = `
              INSERT INTO home_contact_form (language_code, send_us_mail, feel_free_to_write, logistics_desc, need_any_help, get_in_touch_with_us, have_any_question, write_us_email, headquarters, phone_number, fax_number, email_address, hq_address, submit_email)
              VALUES 
              ('en', 'Send Us Mail', 'Feel Free To Write', 'Logistics involves efficient planning and coordination of goods movement.', 'Need Any Help?', 'Get In Touch With Us!', 'Have any question?', 'Write us email', 'Headquarters', '+86 75582222447', '+86 75582192854', 'helen@haixun.co', '13C02, Block A,\\nZhaoxin Huijin Plaza 3085 Shennan East Road,\\nLuohu, Shenzhen.', 'helen@haixun.co'),
              ('zh', '发送邮件', '随时联系我们', '物流涉及货物流动的高效规划 and 协调。', '需要帮助吗？', '与我们取得联系！', '有任何问题？', '给我们发邮件', '总部', '+86 75582222447', '+86 75582192854', 'helen@haixun.co', '深圳市罗湖区深南东路3085号\\n兆鑫汇金大厦A座13C02', 'helen@haixun.co')
            `;
            db.query(insertContactQuery, (err) => {
              if (err) console.error("Error seeding home_contact_form:", err.message);
            });
          }
        });
      });
    }
  });

  // Auto-create contact_page table if it doesn't exist
  const createContactPageTableQuery = `
    CREATE TABLE IF NOT EXISTS contact_page (
      id INT AUTO_INCREMENT PRIMARY KEY,
      language_code VARCHAR(10) NOT NULL,
      send_us_mail VARCHAR(255),
      feel_free_to_write VARCHAR(255),
      logistics_desc TEXT,
      need_any_help VARCHAR(255),
      get_in_touch_with_us VARCHAR(255),
      have_any_question VARCHAR(255),
      write_us_email VARCHAR(255),
      headquarters VARCHAR(255),
      phone_number VARCHAR(50),
      fax_number VARCHAR(50),
      email_address VARCHAR(100),
      hq_address TEXT,
      submit_email VARCHAR(100),
      map_url VARCHAR(500) DEFAULT 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.9747126781313!2d114.11695999999999!3d22.54262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3403f5bf0884ff7b%3A0xda2e416692e764e2!2sZhaoxin%20Huijin%20Plaza!5e0!3m2!1sen!2sin!4v1764335462682!5m2!1sen!2sin',
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      UNIQUE KEY unique_lang (language_code)
    )
  `;
  db.query(createContactPageTableQuery, (err) => {
    if (err) {
      console.error("Error creating contact_page table:", err.message);
    } else {
      // Seed default data if table is empty
      db.query("SELECT COUNT(*) as count FROM contact_page", (err, results) => {
        if (!err && results[0].count === 0) {
          const insertContactPageQuery = `
            INSERT INTO contact_page (language_code, send_us_mail, feel_free_to_write, logistics_desc, need_any_help, get_in_touch_with_us, have_any_question, write_us_email, headquarters, phone_number, fax_number, email_address, hq_address, submit_email)
            VALUES 
            ('en', 'Send Us Mail', 'Feel Free To Write', 'Logistics involves efficient planning and coordination of goods movement.', 'Need Any Help?', 'Get In Touch With Us!', 'Have any question?', 'Write us email', 'Headquarters', '+86 75582222447', '+86 75582192854', 'helen@haixun.co', '13C02, Block A,\\nZhaoxin Huijin Plaza 3085 Shennan East Road,\\nLuohu, Shenzhen.', 'helen@haixun.co'),
            ('zh', '发送邮件', '随时联系我们', '物流涉及货物流动的高效规划 and 协调。', '需要帮助吗？', '与我们取得联系！', '有任何问题？', '给我们发邮件', '总部', '+86 75582222447', '+86 75582192854', 'helen@haixun.co', '深圳市罗湖区深南东路3085号\\n兆鑫汇金大厦A座13C02', 'helen@haixun.co')
          `;
          db.query(insertContactPageQuery, (err) => {
            if (err) console.error("Error seeding contact_page:", err.message);
          });
        }
      });
    }
  });

  // Auto-create home_footer table if it doesn't exist
  const createFooterTableQuery = `
    CREATE TABLE IF NOT EXISTS home_footer (
      id INT AUTO_INCREMENT PRIMARY KEY,
      language_code VARCHAR(10) NOT NULL,
      company VARCHAR(255),
      description TEXT,
      useful_links_title VARCHAR(255),
      contact_us_title VARCHAR(255),
      rights VARCHAR(255),
      fax_label VARCHAR(100),
      office_name VARCHAR(255),
      office_address TEXT,
      office_phone VARCHAR(50),
      office_fax VARCHAR(50),
      office_email VARCHAR(100),
      office_country VARCHAR(100),
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      UNIQUE KEY unique_lang (language_code)
    )
  `;
  db.query(createFooterTableQuery, (err) => {
    if (err) {
      console.error("Error creating home_footer table:", err.message);
    } else {
      // Seed default data if table is empty
      db.query("SELECT COUNT(*) as count FROM home_footer", (err, results) => {
        if (!err && results[0].count === 0) {
          const insertFooterQuery = `
            INSERT INTO home_footer (language_code, company, description, useful_links_title, contact_us_title, rights, fax_label, office_name, office_address, office_phone, office_fax, office_email, office_country)
            VALUES 
            ('en', 'Haixun Global Co., Ltd', 'Leveraging over 30 years of expertise in logistics.', 'Useful Links', 'Contact Us', 'All rights reserved.', 'Fax', 'Shenzhen Office', '13C02, Block A,\\nZhaoxin Huijin Plaza 3085 Shennan East Road,\\nLuohu, Shenzhen.', '+86 75582222447', '+86 75582192854', 'helen@haixun.co', 'China'),
            ('zh', '海迅环球有限公司', '凭借30多年的物流专业知识。', '有用链接', '联系我们', '版权所有。', '传真', '深圳办公室', '深圳市罗湖区深南东路3085号\\n兆鑫汇金大厦A座13C02', '+86 75582222447', '+86 75582192854', 'helen@haixun.co', '中国')
          `;
          db.query(insertFooterQuery, (err) => {
            if (err) console.error("Error seeding home_footer:", err.message);
          });
        }
      });
    }
  });

  // Drop home_hero table if it is outdated (lacks image columns)
  db.query("SHOW COLUMNS FROM home_hero LIKE 'slide1_image'", (err, colResults) => {
    if (!err && colResults && colResults.length === 0) {
      db.query("DROP TABLE IF EXISTS home_hero", (dropErr) => {
        if (!dropErr) console.log("Dropped outdated home_hero table for schema recreation");
      });
    }
  });

  // Auto-create home_hero table if it doesn't exist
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
  db.query(createHeroTableQuery, (err) => {
    if (err) {
      console.error("Error creating home_hero table:", err.message);
    } else {
      // Seed default data if table is empty
      db.query("SELECT COUNT(*) as count FROM home_hero", (err, results) => {
        if (!err && results && results.length > 0 && results[0].count === 0) {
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
          `;
          db.query(insertHeroQuery, (err) => {
            if (err) console.error("Error seeding home_hero:", err.message);
          });
        }
      });
    }
  });

  // Auto-create about_page table if it doesn't exist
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
  db.query(createAboutPageTableQuery, (err) => {
    if (err) {
      console.error("Error creating about_page table:", err.message);
    } else {
      // Seed default data if table is empty
      db.query("SELECT COUNT(*) as count FROM about_page", (err, results) => {
        if (!err && results && results.length > 0 && results[0].count === 0) {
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
          `;
          db.query(insertAboutPageQuery, (err) => {
            if (err) console.error("Error seeding about_page:", err.message);
          });
        }
      });
    }
  });

  // Auto-create countries table if it doesn't exist
  const createCountriesTableQuery = `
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
  db.query(createCountriesTableQuery, (err) => {
    if (err) {
      console.error("Error creating countries table:", err.message);
    } else {
      // Seed default countries if empty
      db.query("SELECT COUNT(*) as count FROM countries", (err, results) => {
        if (!err && results && results.length > 0 && results[0].count === 0) {
          const insertCountriesQuery = `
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
          `;
          db.query(insertCountriesQuery, (err) => {
            if (err) console.error("Error seeding countries:", err.message);
          });
        }
      });
    }
  });

  // Auto-create global_presence_locations table if it doesn't exist
  const createGlobalPresenceLocationsQuery = `
    CREATE TABLE IF NOT EXISTS global_presence_locations (
      id INT AUTO_INCREMENT PRIMARY KEY,
      country_code VARCHAR(10) NOT NULL,
      country_name_en VARCHAR(100) NOT NULL,
      country_name_zh VARCHAR(100) NOT NULL,
      city_name_en VARCHAR(100) NOT NULL,
      city_name_zh VARCHAR(100) NOT NULL,
      address_en TEXT NOT NULL,
      address_zh TEXT NOT NULL,
      lat DECIMAL(10, 8) NOT NULL,
      lng DECIMAL(11, 8) NOT NULL,
      contacts VARCHAR(255) DEFAULT '',
      email VARCHAR(100) DEFAULT '',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `;
  db.query(createGlobalPresenceLocationsQuery, (err) => {
    if (err) {
      console.error("Error creating global_presence_locations table:", err.message);
    } else {
      // Seed default locations if table is empty
      db.query("SELECT COUNT(*) as count FROM global_presence_locations", (err, results) => {
        if (!err && results && results.length > 0 && results[0].count === 0) {
          const insertLocationsQuery = `
            INSERT INTO global_presence_locations (country_code, country_name_en, country_name_zh, city_name_en, city_name_zh, address_en, address_zh, lat, lng, contacts, email)
            VALUES 
            ('in', 'India', '印度', 'Kerala', '喀拉拉邦', 'CC 59/801A Elizabeth Memorial Building, Thevara Ferry Jn, Cochin 682013, Kerala.', 'CC 59/801A Elizabeth Memorial Building, Thevara Ferry Jn, Cochin 682013, Kerala.', 9.9323, 76.2996, '+91 484 4019192 / 93', ''),
            ('in', 'India', '印度', 'Mumbai', '孟买', '803 / 804, Shelton Cubix, Plot No. 87, Sector-15, CBD Belapur, Navi Mumbai, Maharastra - 400614.', '803 / 804, Shelton Cubix, Plot No. 87, Sector-15, CBD Belapur, Navi Mumbai, Maharastra - 400614.', 19.01123, 73.03715, '022-35131688 / 35113475 / 35082586', ''),
            ('in', 'India', '印度', 'Mumbai-Andheri', '孟买-安泰里', '503, Midas, Sahar Plaza Complex, Sir M.V Road, Andheri East, Mumbai 400059', '503, Midas, Sahar Plaza Complex, Sir M.V Road, Andheri East, Mumbai 400059', 19.11303, 72.86848, '+91 8879756838', ''),
            ('in', 'India', '印度', 'Delhi', '德里', '903, Surya Kiran Building K.G Marg, Connaught Place New Delhi - 110001', '903, Surya Kiran Building K.G Marg, Connaught Place New Delhi - 110001', 28.62748, 77.2221, '+91 11 493224477 / 48 /49', ''),
            ('in', 'India', '印度', 'Bangalore', '班加罗尔', '3C-964 IIIrd Cross Street, HRBR LAYOUT 1st Block, Kalayan Nagar Bannaswadi, Bengaluru - 560043.', '3C-964 IIIrd Cross Street, HRBR LAYOUT 1st Block, Kalayan Nagar Bannaswadi, Bengaluru - 560043.', 13.01855, 77.64191, '+91 9841676259', ''),
            ('in', 'India', '印度', 'Kolkata', '加尔各答', 'Merlin Matrix, 3rd floor, Room No. 303 10, D. N. BLOCK, SECTOR - V SALT LAKE CITY, Kolkata – 700091', 'Merlin Matrix, 3rd floor, Room No. 303 10, D. N. BLOCK, SECTOR - V SALT LAKE CITY, Kolkata – 700091', 22.5769, 88.4341, '+91 33 46025458 / 59 / 60/ 61', ''),
            ('my', 'Malaysia', '马来西亚', 'Pasirgudang', '巴西古当', 'Unit 20-03A, Level 20 Menara Zurich, 15 Jalan Dato Abdullah Tahir, 80300 Johor Bahru', 'Unit 20-03A, Level 20 Menara Zurich, 15 Jalan Dato Abdullah Tahir, 80300 Johor Bahru', 1.4842, 103.7629, '+603-3319 2778 / 74 / 75, 79', ''),
            ('my', 'Malaysia', '马来西亚', 'Port Klang', '巴生港', 'MTBBT 2, 3A-5, Jalan Batu Nilam 16, The Landmark (Behind AEON Mall), Bandar Bukit Tinggi 2, 41200, Klang, Selangor D.E', 'MTBBT 2, 3A-5, Jalan Batu Nilam 16, The Landmark (Behind AEON Mall), Bandar Bukit Tinggi 2, 41200, Klang, Selangor D.E', 2.9982, 101.3831, '+603 - 3319 2778 / 74 / 75', ''),
            ('qa', 'Qatar', '卡塔尔', 'Doha', '多哈', 'Office no: 48, 2nd Floor, Al matar Centre, Old Airport Road Doha', 'Office no: 48, 2nd Floor, Al matar Centre, Old Airport Road Doha', 25.276987, 51.520008, '0974 33622555', ''),
            ('sg', 'Singapore', '新加坡', 'Singapore', '新加坡', 'Blk 511 Kampong Bahru Road, #03-01 Keppel Distripark, Singapore - 099447', 'Blk 511 Kampong Bahru Road, #03-01 Keppel Distripark, Singapore - 099447', 1.3521, 103.8198, '+ 65 69080838', 'info.sg@globalconsol.com'),
            ('id', 'Indonesia', '印度尼西亚', 'Jakarta', '雅加达', '408, Lina Building, JL.HR Rasuna Said kav B7, Jakarta', '408, Lina Building, JL.HR Rasuna Said kav B7, Jakarta', -6.2088, 106.8456, '+62 21 529 20292, 522 4887', ''),
            ('id', 'Indonesia', '印度尼西亚', 'Surabaya', '泗水', 'Japfa Indoland Center, Japfa Tower 1, Lantai 4/401-A JL Jend, Basuki Rahmat 129-137, Surabaya 60271', 'Japfa Indoland Center, Japfa Tower 1, Lantai 4/401-A JL Jend, Basuki Rahmat 129-137, Surabaya 60271', -7.2575, 112.7521, '+62 21 529 20292, 522 4887', ''),
            ('lk', 'Sri Lanka', '斯里兰卡', 'Colombo', '科伦坡', 'Ceylinco House, 9th Floor, No. 69, Janadhipathi Mawatha, Colombo 01, Sri Lanka', 'Ceylinco House, 9th Floor, No. 69, Janadhipathi Mawatha, Colombo 01, Sri Lanka', 6.9271, 79.8612, '+94 114477499, +94 114477494 / 98', 'thilanka.cmb@globalconsol.com'),
            ('th', 'Thailand', '泰国', 'Bangkok', '曼谷', '109 CCT Building, 3rd Floor, Rm.3, Surawong Road, Suriyawongse, Bangrak, Bangkok 10500', '109 CCT Building, 3rd Floor, Rm.3, Surawong Road, Suriyawongse, Bangrak, Bangkok 10500', 13.72957, 100.53095, '+662-634-3240, +662-634-3942', ''),
            ('mm', 'Myanmar', '缅甸', 'Yangon', '仰光', 'No.608, Room 8B, Bo Soon Pat Tower, Merchant Street, Pabedan Township, Yangon, Myanmar', 'No.608, Room 8B, Bo Soon Pat Tower, Merchant Street, Pabedan Township, Yangon, Myanmar', 16.8409, 96.1735, '+951 243158, +951 377985, 243101', 'info@globalconsol.com'),
            ('pk', 'Pakistan', '巴基斯坦', 'Karachi', '卡拉奇', 'Suite No.301, 3rd Floor, Fortune Center, Shahrah-e-Faisal, Block 6, PECHS, Karachi, Pakistan', 'Suite No.301, 3rd Floor, Fortune Center, Shahrah-e-Faisal, Block 6, PECHS, Karachi, Pakistan', 24.8608, 67.0097, '+92-300-8282511, +92-21-34302281-5', 'info.pk@globalconsol.com'),
            ('pk', 'Pakistan', '巴基斯坦', 'Lahore', '拉合尔', 'Office # 301, 3rd Floor, Gulberg Arcade Main Market, Gulberg 2, Lahore, Pakistan', 'Office # 301, 3rd Floor, Gulberg Arcade Main Market, Gulberg 2, Lahore, Pakistan', 31.5204, 74.3487, '+92 42-35782306/07/08', 'info.pk@globalconsol.com'),
            ('cn', 'China', '中国', 'Shenzhen', '深圳', '13C02, Block A, Zhaoxin Huijin Plaza 3085 Shennan East Road, Luohu, Shenzhen.', '13C02, Block A, Zhaoxin Huijin Plaza 3085 Shennan East Road, Luohu, Shenzhen.', 22.54262, 114.11696, '', ''),
            ('us', 'USA', '美国', 'Chicago', '芝加哥', '939 W. North Avenue, Suite 750, Chicago, IL 60642', '939 W. North Avenue, Suite 750, Chicago, IL 60642', 41.8622, -87.7209, '+1 847 254 7320', 'info@gglusa.us'),
            ('us', 'USA', '美国', 'New York', '纽约', 'New Jersey Branch, 33 Wood Avenue South Suite 600, Iselin, NJ 08830', 'New Jersey Branch, 33 Wood Avenue South Suite 600, Iselin, NJ 08830', 37.4545, -122.1818, '+1 732 456 6780', 'info@gglusa.us'),
            ('us', 'USA', '美国', 'Los Angeles', '洛杉矶', '2250 South Central Avenue Compton, CA 90220', '2250 South Central Avenue Compton, CA 90220', 40.533, -74.3481, '+1 310 928 3903', 'info@gglusa.us'),
            ('gb', 'UK', '英国', 'London', '伦敦', '167-169 Great Portland Street 5th Floor, London W1W 5PF, United Kingdom', '167-169 Great Portland Street 5th Floor, London W1W 5PF, United Kingdom', 51.5074, -0.1278, '+44 (0) 203 393 9508', ''),
            ('au', 'Australia', '澳大利亚', 'Melbourne', '墨尔本', 'Suite 5, 7-9 Mallet Road, Tullamarine, Victoria, 3043', 'Suite 5, 7-9 Mallet Road, Tullamarine, Victoria, 3043', -37.7064, 144.8503, 'Mob: +61 432254969, Tel: +61 388205157', 'info@gglaustralia.com')
          `;
          db.query(insertLocationsQuery, (err) => {
            if (err) console.error("Error seeding global_presence_locations:", err.message);
          });
        }
      });
    }
  });

  // Auto-create global_presence_settings table if it doesn't exist
  const createGlobalPresenceSettingsQuery = `
    CREATE TABLE IF NOT EXISTS global_presence_settings (
      id INT AUTO_INCREMENT PRIMARY KEY,
      map_url VARCHAR(500) NOT NULL,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `;
  db.query(createGlobalPresenceSettingsQuery, (err) => {
    if (err) {
      console.error("Error creating global_presence_settings table:", err.message);
    } else {
      // Seed default map settings if empty
      db.query("SELECT COUNT(*) as count FROM global_presence_settings", (err, results) => {
        if (!err && results && results.length > 0 && results[0].count === 0) {
          const insertSettingsQuery = `
            INSERT INTO global_presence_settings (map_url)
            VALUES ('https://www.google.com/maps/d/u/0/embed?mid=1Gy9JUvlSaOBrtQaKI7OoYU2KgFymoXg&ehbc')
          `;
          db.query(insertSettingsQuery, (err) => {
            if (err) console.error("Error seeding global_presence_settings:", err.message);
          });
        }
      });
    }
  });
});

// JWT Secret key (should ideally be added to your .env file)
const JWT_SECRET = process.env.JWT_SECRET || 'haixun_super_secret_key_2024';

// --- HEALTH CHECK / TEST DB ENDPOINT ---

app.get('/api/test-db', (req, res) => {
  db.query('SELECT 1', (err, results) => {
    if (err) {
      console.error('Test DB Error:', err.message);
      return res.status(500).json({ status: 'error', message: 'Database connection failed', error: err.message });
    }
    res.json({ status: 'success', message: 'Database connected successfully!' });
  });
});

// --- AUTHENTICATION ENDPOINTS ---

// 1. User Signup Endpoint
app.post('/api/signup', async (req, res) => {
  const { email, password, firstName, lastName } = req.body;
  try {
    // Encrypt the password before saving it to the database
    const hashedPassword = await bcrypt.hash(password, 10);
    const query = 'INSERT INTO users (email, password_hash, first_name, last_name, role) VALUES (?, ?, ?, ?, ?)';
    
    db.query(query, [email, hashedPassword, firstName, lastName, 'user'], (err, result) => {
      if (err) {
        if (err.code === 'ER_DUP_ENTRY') return res.status(400).json({ error: 'Email already exists' });
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }
      res.status(201).json({ message: 'User created successfully' });
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// 2. User Login Endpoint
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const query = 'SELECT * FROM users WHERE email = ?';
  
  db.query(query, [email], async (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (results.length === 0) return res.status(401).json({ error: 'Invalid email or password' });

    const user = results[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) return res.status(401).json({ error: 'Invalid email or password' });

    // Create a secure login token for the frontend
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user.id, email: user.email, firstName: user.first_name, lastName: user.last_name, role: user.role } });
  });
});

// --- HOME PAGE ABOUT SECTION ENDPOINTS ---

// Get About Section Content
app.get('/api/about-section', (req, res) => {
  const lang = req.query.lang || 'en';
  const query = 'SELECT * FROM home_about_section WHERE language_code = ?';
  
  db.query(query, [lang], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (results.length === 0) return res.json(null);
    res.json(results[0]);
  });
});

// Update About Section Content
app.put('/api/admin/about-section', (req, res) => {
  const { language_code, who_we_are, paragraph1, paragraph2, know_more_btn, need_help_text, phone_number } = req.body;
  const query = `
    INSERT INTO home_about_section (language_code, who_we_are, paragraph1, paragraph2, know_more_btn, need_help_text, phone_number)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
    who_we_are = VALUES(who_we_are), paragraph1 = VALUES(paragraph1), paragraph2 = VALUES(paragraph2),
    know_more_btn = VALUES(know_more_btn), need_help_text = VALUES(need_help_text), phone_number = VALUES(phone_number)
  `;
  
  db.query(query, [language_code, who_we_are, paragraph1, paragraph2, know_more_btn, need_help_text, phone_number], (err, result) => {
    if (err) {
      console.error("Update error:", err.message);
      return res.status(500).json({ error: 'Database error', details: err.message });
    }
    res.json({ message: 'About section updated successfully' });
  });
});

// --- HOME PAGE SERVICES SECTION ENDPOINTS ---

// Get Services Section Content
app.get('/api/services-section', (req, res) => {
  const lang = req.query.lang || 'en';
  
  // Fetch headers
  db.query('SELECT * FROM home_services_section WHERE language_code = ?', [lang], (err, headerResults) => {
    if (err) return res.status(500).json({ error: 'Database error fetching headers' });
    
    // Fetch list of services
    db.query('SELECT * FROM home_services_list WHERE language_code = ?', [lang], (err, serviceResults) => {
      if (err) return res.status(500).json({ error: 'Database error fetching services list' });
      
      res.json({
        headers: headerResults.length > 0 ? headerResults[0] : null,
        services: serviceResults
      });
    });
  });
});

// Update Services Section Content
app.put('/api/admin/services-section', (req, res) => {
  const { language_code, headers, services } = req.body;
  
  if (!language_code) return res.status(400).json({ error: 'language_code is required' });

  // Update headers if provided
  const updateHeadersPromise = new Promise((resolve, reject) => {
    if (!headers) return resolve(true);
    const { overline, title, subtitle, read_more_text } = headers;
    const query = `
      INSERT INTO home_services_section (language_code, overline, title, subtitle, read_more_text)
      VALUES (?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
      overline = VALUES(overline), title = VALUES(title), subtitle = VALUES(subtitle), read_more_text = VALUES(read_more_text)
    `;
    db.query(query, [language_code, overline, title, subtitle, read_more_text], (err) => {
      if (err) reject(err);
      else resolve(true);
    });
  });

  // Update services if provided
  const updateServicesPromise = new Promise((resolve, reject) => {
    if (!services || !Array.isArray(services)) return resolve(true);
    
    let completed = 0;
    if (services.length === 0) return resolve(true);

    services.forEach(service => {
      const { service_key, title, description, image_path, link_path, icon_name } = service;
      const query = `
        INSERT INTO home_services_list (service_key, language_code, title, description, image_path, link_path, icon_name)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
        title = VALUES(title), description = VALUES(description), image_path = VALUES(image_path), link_path = VALUES(link_path), icon_name = VALUES(icon_name)
      `;
      db.query(query, [service_key, language_code, title, description, image_path, link_path, icon_name], (err) => {
        if (err) {
          reject(err);
        } else {
          completed++;
          if (completed === services.length) {
            resolve(true);
          }
        }
      });
    });
  });

  Promise.all([updateHeadersPromise, updateServicesPromise])
    .then(() => {
      res.json({ message: 'Services section updated successfully' });
    })
    .catch(err => {
      console.error("Update services error:", err.message);
      res.status(500).json({ error: 'Database error updating services section', details: err.message });
    });
});

// --- HOME PAGE ADVANTAGES SECTION ENDPOINTS ---

// Get Advantages Section Content
app.get('/api/advantages-section', (req, res) => {
  const lang = req.query.lang || 'en';
  
  // Fetch headers
  db.query('SELECT * FROM home_advantages_section WHERE language_code = ?', [lang], (err, headerResults) => {
    if (err) return res.status(500).json({ error: 'Database error fetching headers' });
    
    // Fetch list of advantages
    db.query('SELECT * FROM home_advantages_list WHERE language_code = ?', [lang], (err, advantageResults) => {
      if (err) return res.status(500).json({ error: 'Database error fetching advantages list' });
      
      res.json({
        headers: headerResults.length > 0 ? headerResults[0] : null,
        advantages: advantageResults
      });
    });
  });
});

// Update Advantages Section Content
app.put('/api/admin/advantages-section', (req, res) => {
  const { language_code, headers, advantages } = req.body;
  
  if (!language_code) return res.status(400).json({ error: 'language_code is required' });

  // Update headers if provided
  const updateHeadersPromise = new Promise((resolve, reject) => {
    if (!headers) return resolve(true);
    const { title, subtitle } = headers;
    const query = `
      INSERT INTO home_advantages_section (language_code, title, subtitle)
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE
      title = VALUES(title), subtitle = VALUES(subtitle)
    `;
    db.query(query, [language_code, title, subtitle], (err) => {
      if (err) reject(err);
      else resolve(true);
    });
  });

  // Update advantages if provided
  const updateAdvantagesPromise = new Promise((resolve, reject) => {
    if (!advantages || !Array.isArray(advantages)) return resolve(true);
    
    let completed = 0;
    if (advantages.length === 0) return resolve(true);

    advantages.forEach(adv => {
      const { advantage_key, title, description, image_path, icon_name } = adv;
      const query = `
        INSERT INTO home_advantages_list (advantage_key, language_code, title, description, image_path, icon_name)
        VALUES (?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
        title = VALUES(title), description = VALUES(description), image_path = VALUES(image_path), icon_name = VALUES(icon_name)
      `;
      db.query(query, [advantage_key, language_code, title, description, image_path, icon_name], (err) => {
        if (err) {
          reject(err);
        } else {
          completed++;
          if (completed === advantages.length) {
            resolve(true);
          }
        }
      });
    });
  });

  Promise.all([updateHeadersPromise, updateAdvantagesPromise])
    .then(() => {
      res.json({ message: 'Advantages section updated successfully' });
    })
    .catch(err => {
      console.error("Update advantages error:", err.message);
      res.status(500).json({ error: 'Database error updating advantages section', details: err.message });
    });
});

// --- HOME PAGE CONTACT FORM ENDPOINTS ---

// Get Contact Form Content
app.get('/api/contact-form', (req, res) => {
  const lang = req.query.lang || 'en';
  const query = 'SELECT * FROM home_contact_form WHERE language_code = ?';
  
  db.query(query, [lang], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error fetching contact form info' });
    if (results.length === 0) return res.json(null);
    res.json(results[0]);
  });
});

// Update Contact Form Content
app.put('/api/admin/contact-form', (req, res) => {
  const { 
    language_code, 
    send_us_mail, 
    feel_free_to_write, 
    logistics_desc, 
    need_any_help, 
    get_in_touch_with_us, 
    have_any_question, 
    write_us_email, 
    headquarters, 
    phone_number, 
    fax_number, 
    email_address, 
    hq_address, 
    submit_email,
    map_url
  } = req.body;
  
  if (!language_code) return res.status(400).json({ error: 'language_code is required' });

  const query = `
    INSERT INTO home_contact_form (
      language_code, send_us_mail, feel_free_to_write, logistics_desc, need_any_help, 
      get_in_touch_with_us, have_any_question, write_us_email, headquarters, 
      phone_number, fax_number, email_address, hq_address, submit_email, map_url
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
    send_us_mail = VALUES(send_us_mail), 
    feel_free_to_write = VALUES(feel_free_to_write), 
    logistics_desc = VALUES(logistics_desc), 
    need_any_help = VALUES(need_any_help),
    get_in_touch_with_us = VALUES(get_in_touch_with_us), 
    have_any_question = VALUES(have_any_question), 
    write_us_email = VALUES(write_us_email), 
    headquarters = VALUES(headquarters), 
    phone_number = VALUES(phone_number), 
    fax_number = VALUES(fax_number), 
    email_address = VALUES(email_address), 
    hq_address = VALUES(hq_address), 
    submit_email = VALUES(submit_email),
    map_url = VALUES(map_url)
  `;
  
  db.query(
    query, 
    [
      language_code, send_us_mail, feel_free_to_write, logistics_desc, need_any_help, 
      get_in_touch_with_us, have_any_question, write_us_email, headquarters, 
      phone_number, fax_number, email_address, hq_address, submit_email, map_url
    ], 
    (err) => {
      if (err) {
        console.error("Update contact form error:", err.message);
        return res.status(500).json({ error: 'Database error', details: err.message });
      }
      res.json({ message: 'Contact form info updated successfully' });
    }
  );
});

// --- CONTACT PAGE ENDPOINTS ---

// Get Contact Page Content
app.get('/api/contact-page', (req, res) => {
  const lang = req.query.lang || 'en';
  const query = 'SELECT * FROM contact_page WHERE language_code = ?';
  
  db.query(query, [lang], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error fetching contact page info' });
    if (results.length === 0) return res.json(null);
    res.json(results[0]);
  });
});

// Update Contact Page Content
app.put('/api/admin/contact-page', (req, res) => {
  const { 
    language_code, 
    send_us_mail, 
    feel_free_to_write, 
    logistics_desc, 
    need_any_help, 
    get_in_touch_with_us, 
    have_any_question, 
    write_us_email, 
    headquarters, 
    phone_number, 
    fax_number, 
    email_address, 
    hq_address, 
    submit_email,
    map_url
  } = req.body;
  
  if (!language_code) return res.status(400).json({ error: 'language_code is required' });

  const query = `
    INSERT INTO contact_page (
      language_code, send_us_mail, feel_free_to_write, logistics_desc, need_any_help, 
      get_in_touch_with_us, have_any_question, write_us_email, headquarters, 
      phone_number, fax_number, email_address, hq_address, submit_email, map_url
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
    send_us_mail = VALUES(send_us_mail), 
    feel_free_to_write = VALUES(feel_free_to_write), 
    logistics_desc = VALUES(logistics_desc), 
    need_any_help = VALUES(need_any_help),
    get_in_touch_with_us = VALUES(get_in_touch_with_us), 
    have_any_question = VALUES(have_any_question), 
    write_us_email = VALUES(write_us_email), 
    headquarters = VALUES(headquarters), 
    phone_number = VALUES(phone_number), 
    fax_number = VALUES(fax_number), 
    email_address = VALUES(email_address), 
    hq_address = VALUES(hq_address), 
    submit_email = VALUES(submit_email),
    map_url = VALUES(map_url)
  `;
  
  db.query(
    query, 
    [
      language_code, send_us_mail, feel_free_to_write, logistics_desc, need_any_help, 
      get_in_touch_with_us, have_any_question, write_us_email, headquarters, 
      phone_number, fax_number, email_address, hq_address, submit_email, map_url
    ], 
    (err) => {
      if (err) {
        console.error("Update contact page error:", err.message);
        return res.status(500).json({ error: 'Database error', details: err.message });
      }
      res.json({ success: true, message: 'Contact page configuration updated successfully!' });
    }
  );
});

// --- HOME PAGE FOOTER ENDPOINTS ---

// Get Footer Content
app.get('/api/footer', (req, res) => {
  const lang = req.query.lang || 'en';
  const query = 'SELECT * FROM home_footer WHERE language_code = ?';
  
  db.query(query, [lang], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error fetching footer content' });
    if (results.length === 0) return res.json(null);
    res.json(results[0]);
  });
});

// Update Footer Content
app.put('/api/admin/footer', (req, res) => {
  const { 
    language_code, 
    company, 
    description, 
    useful_links_title, 
    contact_us_title, 
    rights, 
    fax_label, 
    office_name, 
    office_address, 
    office_phone, 
    office_fax, 
    office_email, 
    office_country 
  } = req.body;
  
  if (!language_code) return res.status(400).json({ error: 'language_code is required' });

  const query = `
    INSERT INTO home_footer (
      language_code, company, description, useful_links_title, contact_us_title, rights, 
      fax_label, office_name, office_address, office_phone, office_fax, office_email, office_country
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
    company = VALUES(company), 
    description = VALUES(description), 
    useful_links_title = VALUES(useful_links_title), 
    contact_us_title = VALUES(contact_us_title), 
    rights = VALUES(rights), 
    fax_label = VALUES(fax_label), 
    office_name = VALUES(office_name), 
    office_address = VALUES(office_address), 
    office_phone = VALUES(office_phone), 
    office_fax = VALUES(office_fax), 
    office_email = VALUES(office_email), 
    office_country = VALUES(office_country)
  `;
  
  db.query(
    query, 
    [
      language_code, company, description, useful_links_title, contact_us_title, rights, 
      fax_label, office_name, office_address, office_phone, office_fax, office_email, office_country
    ], 
    (err) => {
      if (err) {
        console.error("Update footer error:", err.message);
        return res.status(500).json({ error: 'Database error', details: err.message });
      }
      res.json({ message: 'Footer info updated successfully' });
    }
  );
});

// --- COUNTRIES CONFIGURATION ENDPOINTS ---

// Get all countries
app.get('/api/countries', (req, res) => {
  db.query('SELECT * FROM countries ORDER BY priority ASC, company ASC', (err, results) => {
    if (err) {
      console.error("Fetch countries error:", err.message);
      return res.status(500).json({ error: 'Database error fetching countries' });
    }
    res.json(results);
  });
});

// Add a country
app.post('/api/admin/countries', (req, res) => {
  const { country, company, website, priority, flag, hide_for, route } = req.body;
  if (!country) return res.status(400).json({ error: 'Country name is required' });

  const query = 'INSERT INTO countries (country, company, website, priority, flag, hide_for, route) VALUES (?, ?, ?, ?, ?, ?, ?)';
  db.query(query, [country.toUpperCase(), company, website, priority || 10, flag, hide_for, route], (err, result) => {
    if (err) {
      console.error("Add country error:", err.message);
      if (err.code === 'ER_DUP_ENTRY') return res.status(400).json({ error: 'Country already exists' });
      return res.status(500).json({ error: 'Database error adding country', details: err.message });
    }
    res.status(201).json({ message: 'Country added successfully', id: result.insertId });
  });
});

// Update a country
app.put('/api/admin/countries/:id', (req, res) => {
  const { id } = req.params;
  const { country, company, website, priority, flag, hide_for, route } = req.body;
  if (!country) return res.status(400).json({ error: 'Country name is required' });

  const query = 'UPDATE countries SET country = ?, company = ?, website = ?, priority = ?, flag = ?, hide_for = ?, route = ? WHERE id = ?';
  db.query(query, [country.toUpperCase(), company, website, priority || 10, flag, hide_for, route, id], (err) => {
    if (err) {
      console.error("Update country error:", err.message);
      if (err.code === 'ER_DUP_ENTRY') return res.status(400).json({ error: 'Country name already exists' });
      return res.status(500).json({ error: 'Database error updating country', details: err.message });
    }
    res.json({ message: 'Country updated successfully' });
  });
});

// Delete a country
app.delete('/api/admin/countries/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM countries WHERE id = ?', [id], (err) => {
    if (err) {
      console.error("Delete country error:", err.message);
      return res.status(500).json({ error: 'Database error deleting country', details: err.message });
    }
    res.json({ message: 'Country deleted successfully' });
  });
});

// --- HOME PAGE HERO ENDPOINTS ---

// Get Hero Content
app.get('/api/hero', (req, res) => {
  const lang = req.query.lang || 'en';
  const query = 'SELECT * FROM home_hero WHERE language_code = ?';
  
  db.query(query, [lang], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error fetching hero content' });
    if (results.length === 0) return res.json(null);
    res.json(results[0]);
  });
});

// Update Hero Content
app.put('/api/admin/hero', (req, res) => {
  const { 
    language_code, 
    slide1_title, 
    slide1_subtitle, 
    slide1_image,
    slide2_title, 
    slide2_subtitle, 
    slide2_image,
    slide3_title, 
    slide3_subtitle, 
    slide3_image,
    video_src,
    video_poster,
    use_video,
    cta_text
  } = req.body;
  
  if (!language_code) return res.status(400).json({ error: 'language_code is required' });

  const query = `
    INSERT INTO home_hero (
      language_code, slide1_title, slide1_subtitle, slide1_image,
      slide2_title, slide2_subtitle, slide2_image, 
      slide3_title, slide3_subtitle, slide3_image,
      video_src, video_poster, use_video, cta_text
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
    slide1_title = VALUES(slide1_title), 
    slide1_subtitle = VALUES(slide1_subtitle), 
    slide1_image = VALUES(slide1_image),
    slide2_title = VALUES(slide2_title), 
    slide2_subtitle = VALUES(slide2_subtitle), 
    slide2_image = VALUES(slide2_image),
    slide3_title = VALUES(slide3_title), 
    slide3_subtitle = VALUES(slide3_subtitle), 
    slide3_image = VALUES(slide3_image),
    video_src = VALUES(video_src),
    video_poster = VALUES(video_poster),
    use_video = VALUES(use_video),
    cta_text = VALUES(cta_text)
  `;
  
  db.query(
    query, 
    [
      language_code, slide1_title, slide1_subtitle, slide1_image,
      slide2_title, slide2_subtitle, slide2_image, 
      slide3_title, slide3_subtitle, slide3_image,
      video_src, video_poster, use_video, cta_text
    ], 
    (err) => {
      if (err) {
        console.error("Update hero error:", err.message);
        return res.status(500).json({ error: 'Database error', details: err.message });
      }
      res.json({ message: 'Hero content updated successfully' });
    }
  );
});

// --- ABOUT PAGE ENDPOINTS ---

// Get About Page Content
app.get('/api/about-page', (req, res) => {
  const lang = req.query.lang || 'en';
  const query = 'SELECT * FROM about_page WHERE language_code = ?';
  
  db.query(query, [lang], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error fetching about page content' });
    if (results.length === 0) return res.json(null);
    res.json(results[0]);
  });
});

// Update About Page Content
app.put('/api/admin/about-page', (req, res) => {
  const { 
    language_code, 
    who_we_are, 
    title, 
    subtitle, 
    page_paragraph1, 
    page_paragraph2, 
    years_number, 
    years_of_growth, 
    image_path, 
    pattern_path
  } = req.body;
  
  if (!language_code) return res.status(400).json({ error: 'language_code is required' });

  const query = `
    INSERT INTO about_page (
      language_code, who_we_are, title, subtitle, page_paragraph1, page_paragraph2, 
      years_number, years_of_growth, image_path, pattern_path
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
    who_we_are = VALUES(who_we_are), 
    title = VALUES(title), 
    subtitle = VALUES(subtitle), 
    page_paragraph1 = VALUES(page_paragraph1), 
    page_paragraph2 = VALUES(page_paragraph2), 
    years_number = VALUES(years_number), 
    years_of_growth = VALUES(years_of_growth), 
    image_path = VALUES(image_path), 
    pattern_path = VALUES(pattern_path)
  `;
  
  db.query(
    query, 
    [
      language_code, who_we_are, title, subtitle, page_paragraph1, page_paragraph2, 
      years_number, years_of_growth, image_path, pattern_path
    ], 
    (err) => {
      if (err) {
        console.error("Update about page error:", err.message);
        return res.status(500).json({ error: 'Database error', details: err.message });
      }
      res.json({ message: 'About page content updated successfully' });
    }
  );
});

// --- SERVICE DETAILS ENDPOINTS ---

// Get Service Details by key and lang
app.get('/api/service-details', (req, res) => {
  const service_key = req.query.service_key;
  const lang = req.query.lang || 'en';
  
  if (!service_key) return res.status(400).json({ error: 'service_key is required' });
  
  const query = 'SELECT * FROM service_details WHERE service_key = ? AND language_code = ?';
  db.query(query, [service_key, lang], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error fetching service details' });
    if (results.length === 0) return res.json(null);
    res.json(results[0]);
  });
});

// Update Service Details Content (Admin)
app.put('/api/admin/service-details', (req, res) => {
  const { 
    service_key,
    language_code, 
    hero_image, 
    hero_title, 
    hero_tagline, 
    main_image, 
    description_title, 
    content1, 
    content2, 
    content3
  } = req.body;
  
  if (!service_key || !language_code) {
    return res.status(400).json({ error: 'service_key and language_code are required' });
  }

  const query = `
    INSERT INTO service_details (
      service_key, language_code, hero_image, hero_title, hero_tagline, 
      main_image, description_title, content1, content2, content3
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
    hero_image = VALUES(hero_image), 
    hero_title = VALUES(hero_title), 
    hero_tagline = VALUES(hero_tagline), 
    main_image = VALUES(main_image), 
    description_title = VALUES(description_title), 
    content1 = VALUES(content1), 
    content2 = VALUES(content2), 
    content3 = VALUES(content3)
  `;
  
  db.query(
    query, 
    [
      service_key, language_code, hero_image, hero_title, hero_tagline, 
      main_image, description_title, content1, content2, content3
    ], 
    (err) => {
      if (err) {
        console.error("Update service details error:", err.message);
        return res.status(500).json({ error: 'Database error', details: err.message });
      }
      res.json({ message: 'Service details updated successfully' });
    }
  );
});

// --- ARTICLES (BLOG) ENDPOINTS ---

// Get all articles (filtered by lang, or all if lang='all')
app.get('/api/articles', (req, res) => {
  const lang = req.query.lang || 'en';
  const query = lang === 'all'
    ? 'SELECT * FROM articles ORDER BY published_at DESC'
    : 'SELECT * FROM articles WHERE language_code = ? ORDER BY published_at DESC';
  
  const params = lang === 'all' ? [] : [lang];
  
  db.query(query, params, (err, results) => {
    if (err) {
      console.error("Error fetching articles:", err.message);
      return res.status(500).json({ error: 'Database error fetching articles' });
    }
    res.json(results);
  });
});

// Get a single article by slug
app.get('/api/articles/:slug', (req, res) => {
  const { slug } = req.params;
  const lang = req.query.lang || 'en';
  
  const query = 'SELECT * FROM articles WHERE slug = ? AND language_code = ?';
  db.query(query, [slug, lang], (err, results) => {
    if (err) {
      console.error("Error fetching article by slug:", err.message);
      return res.status(500).json({ error: 'Database error fetching article' });
    }
    if (results.length === 0) {
      // Fallback: search by slug only if exact language mismatch
      const fallbackQuery = 'SELECT * FROM articles WHERE slug = ?';
      db.query(fallbackQuery, [slug], (fallbackErr, fallbackResults) => {
        if (fallbackErr || fallbackResults.length === 0) {
          return res.status(404).json({ error: 'Article not found' });
        }
        return res.json(fallbackResults[0]);
      });
    } else {
      res.json(results[0]);
    }
  });
});

// Admin: Get all articles (for management list)
app.get('/api/admin/articles', (req, res) => {
  const query = 'SELECT * FROM articles ORDER BY published_at DESC';
  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching admin articles list:", err.message);
      return res.status(500).json({ error: 'Database query failed' });
    }
    res.json(results);
  });
});

// Admin: Create new article
app.post('/api/admin/articles', (req, res) => {
  const { 
    language_code, title, subtitle, content, excerpt, slug, featured_image 
  } = req.body;
  
  if (!language_code || !title || !content || !slug) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  const query = `
    INSERT INTO articles (language_code, title, subtitle, content, excerpt, slug, featured_image)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  
  db.query(
    query, 
    [language_code, title, subtitle, content, excerpt, slug, featured_image], 
    (err, result) => {
      if (err) {
        console.error("Error creating article:", err.message);
        return res.status(500).json({ error: 'Database error', details: err.message });
      }
      res.json({ message: 'Article created successfully', id: result.insertId });
    }
  );
});

// Admin: Update article by ID
app.put('/api/admin/articles/:id', (req, res) => {
  const { id } = req.params;
  const { 
    language_code, title, subtitle, content, excerpt, slug, featured_image 
  } = req.body;
  
  if (!language_code || !title || !content || !slug) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  const query = `
    UPDATE articles 
    SET language_code = ?, title = ?, subtitle = ?, content = ?, excerpt = ?, slug = ?, featured_image = ?
    WHERE id = ?
  `;
  
  db.query(
    query, 
    [language_code, title, subtitle, content, excerpt, slug, featured_image, id], 
    (err) => {
      if (err) {
        console.error("Error updating article:", err.message);
        return res.status(500).json({ error: 'Database error', details: err.message });
      }
      res.json({ message: 'Article updated successfully' });
    }
  );
});

// Admin: Delete article by ID
app.delete('/api/admin/articles/:id', (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM articles WHERE id = ?';
  db.query(query, [id], (err) => {
    if (err) {
      console.error("Error deleting article:", err.message);
      return res.status(500).json({ error: 'Database query failed', details: err.message });
    }
    res.json({ message: 'Article deleted successfully' });
  });
});

// --- GLOBAL PRESENCE ENDPOINTS ---

// Get all locations
app.get('/api/global-presence/locations', (req, res) => {
  db.query('SELECT * FROM global_presence_locations ORDER BY country_name_en ASC, city_name_en ASC', (err, results) => {
    if (err) {
      console.error("Fetch global presence error:", err.message);
      return res.status(500).json({ error: 'Database error fetching global presence locations' });
    }
    res.json(results);
  });
});

// Get settings
app.get('/api/global-presence/settings', (req, res) => {
  db.query('SELECT * FROM global_presence_settings LIMIT 1', (err, results) => {
    if (err) {
      console.error("Fetch settings error:", err.message);
      return res.status(500).json({ error: 'Database error fetching settings' });
    }
    res.json(results[0] || { map_url: "https://www.google.com/maps/d/u/0/embed?mid=1Gy9JUvlSaOBrtQaKI7OoYU2KgFymoXg&ehbc" });
  });
});

// Update settings
app.put('/api/admin/global-presence/settings', (req, res) => {
  const { map_url } = req.body;
  if (!map_url) return res.status(400).json({ error: 'Map URL is required' });

  db.query('SELECT COUNT(*) as count FROM global_presence_settings', (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    
    if (results[0].count === 0) {
      db.query('INSERT INTO global_presence_settings (map_url) VALUES (?)', [map_url], (err) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        res.json({ message: 'Settings saved successfully' });
      });
    } else {
      db.query('UPDATE global_presence_settings SET map_url = ? WHERE id = 1', [map_url], (err) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        res.json({ message: 'Settings updated successfully' });
      });
    }
  });
});

// Add a location
app.post('/api/admin/global-presence/locations', (req, res) => {
  const { country_code, country_name_en, country_name_zh, city_name_en, city_name_zh, address_en, address_zh, lat, lng, contacts, email } = req.body;
  if (!country_code || !country_name_en || !city_name_en) {
    return res.status(400).json({ error: 'Country code, country name (EN), and city name (EN) are required' });
  }

  const query = `
    INSERT INTO global_presence_locations 
    (country_code, country_name_en, country_name_zh, city_name_en, city_name_zh, address_en, address_zh, lat, lng, contacts, email) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  db.query(query, [
    country_code.toLowerCase(), country_name_en, country_name_zh || country_name_en,
    city_name_en, city_name_zh || city_name_en, address_en || '', address_zh || address_en || '',
    lat || 0, lng || 0, contacts || '', email || ''
  ], (err, result) => {
    if (err) {
      console.error("Add location error:", err.message);
      return res.status(500).json({ error: 'Database error adding location', details: err.message });
    }
    res.status(201).json({ message: 'Location added successfully', id: result.insertId });
  });
});

// Update a location
app.put('/api/admin/global-presence/locations/:id', (req, res) => {
  const { id } = req.params;
  const { country_code, country_name_en, country_name_zh, city_name_en, city_name_zh, address_en, address_zh, lat, lng, contacts, email } = req.body;
  if (!country_code || !country_name_en || !city_name_en) {
    return res.status(400).json({ error: 'Country code, country name (EN), and city name (EN) are required' });
  }

  const query = `
    UPDATE global_presence_locations 
    SET country_code = ?, country_name_en = ?, country_name_zh = ?, city_name_en = ?, city_name_zh = ?, 
        address_en = ?, address_zh = ?, lat = ?, lng = ?, contacts = ?, email = ? 
    WHERE id = ?
  `;
  db.query(query, [
    country_code.toLowerCase(), country_name_en, country_name_zh || country_name_en,
    city_name_en, city_name_zh || city_name_en, address_en || '', address_zh || address_en || '',
    lat || 0, lng || 0, contacts || '', email || '', id
  ], (err) => {
    if (err) {
      console.error("Update location error:", err.message);
      return res.status(500).json({ error: 'Database error updating location', details: err.message });
    }
    res.json({ message: 'Location updated successfully' });
  });
});

// Delete a location
app.delete('/api/admin/global-presence/locations/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM global_presence_locations WHERE id = ?', [id], (err) => {
    if (err) {
      console.error("Delete location error:", err.message);
      return res.status(500).json({ error: 'Database error deleting location', details: err.message });
    }
    res.json({ message: 'Location deleted successfully' });
  });
});

// Start the server only when not running on Vercel
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5001;
  app.listen(PORT, () => {
    console.log(`Backend server is running on port ${PORT}`);
  });
}

export default app;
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

const createHeadersTableQuery = `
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

const headers = [
  {
    language_code: 'en',
    overline: 'What We Do',
    title: 'Our Services',
    subtitle: 'Comprehensive logistics solutions tailored to your needs',
    read_more_text: 'Read More'
  },
  {
    language_code: 'zh',
    overline: '我们的服务',
    title: '我们的服务',
    subtitle: '为您量身定制的综合物流解决方案',
    read_more_text: '阅读更多'
  }
];

const services = [
  // LCL
  {
    service_key: 'lcl',
    language_code: 'en',
    title: 'LCL Services',
    description: 'HAIXUN operates its own consolidation services on multiple trade routes.',
    image_path: '/fcp.jpg',
    link_path: '/services/lcl',
    icon_name: 'Boxes'
  },
  {
    service_key: 'lcl',
    language_code: 'zh',
    title: '拼箱服务',
    description: '海迅在许多贸易航线上运营自己的拼箱服务。凭借其庞大的拼箱网络，公司能够提供具有竞争力的价格和多种航班选择。',
    image_path: '/fcp.jpg',
    link_path: '/services/lcl',
    icon_name: 'Boxes'
  },

  // FCL
  {
    service_key: 'fcl',
    language_code: 'en',
    title: 'FCL Services',
    description: 'HAIXUN owns a fleet of containers, including special equipment.',
    image_path: '/ocean-freight-realistic.jpg',
    link_path: '/services/fcl',
    icon_name: 'Ship'
  },
  {
    service_key: 'fcl',
    language_code: 'zh',
    title: '整柜服务',
    description: '海迅拥有自己的集装箱车队，包括特殊设备，以满足客户的特殊要求，并专注于许多贸易航线。',
    image_path: '/ocean-freight-realistic.jpg',
    link_path: '/services/fcl',
    icon_name: 'Ship'
  },

  // Warehouse Management
  {
    service_key: 'warehousing',
    language_code: 'en',
    title: 'Warehouse Management',
    description: 'HAIXUN is well equipped to handle the warehousing of various commodities including cold storage.',
    image_path: '/warehouse-realistic.jpg',
    link_path: '/services/warehousing',
    icon_name: 'Warehouse'
  },
  {
    service_key: 'warehousing',
    language_code: 'zh',
    title: '仓储管理',
    description: '海迅具备处理各种商品仓储的能力，包括冷藏仓储。',
    image_path: '/warehouse-realistic.jpg',
    link_path: '/services/warehousing',
    icon_name: 'Warehouse'
  },

  // Project Logistics
  {
    service_key: 'project-cargo',
    language_code: 'en',
    title: 'Project Logistics',
    description: 'Specialized handling of oversized, heavy-lift, and complex project cargo.',
    image_path: '/Projectcargofrontbanner.jpg',
    link_path: '/services/project-cargo',
    icon_name: 'Package'
  },
  {
    service_key: 'project-cargo',
    language_code: 'zh',
    title: '项目物流',
    description: '安全及时地处理复杂的大型项目货物。',
    image_path: '/Projectcargofrontbanner.jpg',
    link_path: '/services/project-cargo',
    icon_name: 'Package'
  },

  // Air Shipments
  {
    service_key: 'air-freight',
    language_code: 'en',
    title: 'Air Shipments',
    description: 'HAIXUN can provide customized sea-air & air-sea options to meet customer\'s deadline/timeliness and achieve cost savings.',
    image_path: '/Airfrontbannner.png',
    link_path: '/services/air-freight',
    icon_name: 'Plane'
  },
  {
    service_key: 'air-freight',
    language_code: 'zh',
    title: '空运',
    description: '快速可靠的空运解决方案，将您的业务连接 to 全球市场。',
    image_path: '/Airfrontbannner.png',
    link_path: '/services/air-freight',
    icon_name: 'Plane'
  },

  // Customs
  {
    service_key: 'customs-clearance',
    language_code: 'en',
    title: 'Customs Declaration & Inspection',
    description: 'As one of the leading custom clearing agents, we ensure that all clearance formalities are done in a smooth.',
    image_path: '/customs.jpg',
    link_path: '/services/customs-clearance',
    icon_name: 'FileCheck'
  },
  {
    service_key: 'customs-clearance',
    language_code: 'zh',
    title: '报关检验',
    description: '顺利高效地完成所有海关手续和检验。',
    image_path: '/customs.jpg',
    link_path: '/services/customs-clearance',
    icon_name: 'FileCheck'
  },

  // Import
  {
    service_key: 'import',
    language_code: 'en',
    title: 'Import',
    description: 'Comprehensive import handling services.',
    image_path: '/cfs-realistic.jpg',
    link_path: '/services/import',
    icon_name: 'ArrowDownToLine'
  },
  {
    service_key: 'import',
    language_code: 'zh',
    title: '进口服务',
    description: '全面的进口处理服务。',
    image_path: '/cfs-realistic.jpg',
    link_path: '/services/import',
    icon_name: 'ArrowDownToLine'
  },

  // Consolidation
  {
    service_key: 'consolidation',
    language_code: 'en',
    title: 'LCL Consolidation',
    description: 'Direct export consolidations to key destinations.',
    image_path: '/lcl-realistic.jpg',
    link_path: '/services/consolidation',
    icon_name: 'Boxes'
  },
  {
    service_key: 'consolidation',
    language_code: 'zh',
    title: '拼箱整合',
    description: '直接出口整合到关键目的地。',
    image_path: '/lcl-realistic.jpg',
    link_path: '/services/consolidation',
    icon_name: 'Boxes'
  },

  // OOG
  {
    service_key: 'oog-shipments',
    language_code: 'en',
    title: 'OOG Shipments - Inter Island Movements',
    description: 'Cargo loading, lashing, survey arrangements for out-of-gauge cargo.',
    image_path: '/project-cargo-realistic.jpg',
    link_path: '/services/oog-shipments',
    icon_name: 'Container'
  },
  {
    service_key: 'oog-shipments',
    language_code: 'zh',
    title: '超规格货物运输 - 岛际运输',
    description: '货物装载、捆扎、勘察安排。',
    image_path: '/project-cargo-realistic.jpg',
    link_path: '/services/oog-shipments',
    icon_name: 'Container'
  }
];

const pool = db.promise();

async function run() {
  try {
    // 1. Setup headers table and data
    await pool.query(createHeadersTableQuery);
    console.log('Table home_services_section created or already exists.');
    
    await pool.query('DELETE FROM home_services_section');
    console.log('Table home_services_section cleared.');
    
    const insertHeaderQuery = `
      INSERT INTO home_services_section (language_code, overline, title, subtitle, read_more_text)
      VALUES (?, ?, ?, ?, ?)
    `;
    for (const h of headers) {
      await pool.query(insertHeaderQuery, [h.language_code, h.overline, h.title, h.subtitle, h.read_more_text]);
    }
    console.log('Seeded home_services_section headers successfully.');

    // 2. Setup services list table and data
    await pool.query(createServicesListTableQuery);
    console.log('Table home_services_list created or already exists.');
    
    await pool.query('DELETE FROM home_services_list');
    console.log('Table home_services_list cleared.');
    
    const insertServiceQuery = `
      INSERT INTO home_services_list (service_key, language_code, title, description, image_path, link_path, icon_name)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    for (const s of services) {
      await pool.query(insertServiceQuery, [
        s.service_key,
        s.language_code,
        s.title,
        s.description,
        s.image_path,
        s.link_path,
        s.icon_name
      ]);
    }
    console.log('Seeded home_services_list with 9 services in English and Chinese successfully.');
    process.exit(0);
  } catch (err) {
    console.error('Migration failed:', err.message);
    process.exit(1);
  }
}

run();

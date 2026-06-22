-- =======================================================
-- SQL CODE FOR HOME PAGE SERVICES SECTION (CARDS & HEADERS)
-- =======================================================

-- Table structure for home_services_section (Home page section headers)
CREATE TABLE IF NOT EXISTS `home_services_section` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `language_code` VARCHAR(10) NOT NULL,
  `overline` VARCHAR(255),
  `title` VARCHAR(255),
  `subtitle` TEXT,
  `read_more_text` VARCHAR(100),
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY `unique_lang` (`language_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table structure for home_services_list (Home page services list cards)
CREATE TABLE IF NOT EXISTS `home_services_list` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `service_key` VARCHAR(50) NOT NULL,
  `language_code` VARCHAR(10) NOT NULL,
  `title` VARCHAR(255),
  `description` TEXT,
  `image_path` VARCHAR(255),
  `link_path` VARCHAR(255),
  `icon_name` VARCHAR(50),
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY `unique_service_lang` (`service_key`, `language_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Clear previous data
DELETE FROM `home_services_section`;
DELETE FROM `home_services_list`;

-- Seed Section Headers (en/zh)
INSERT INTO `home_services_section` 
  (`language_code`, `overline`, `title`, `subtitle`, `read_more_text`)
VALUES
  ('en', 'What We Do', 'Our Services', 'Comprehensive logistics solutions tailored to your needs', 'Read More'),
  ('zh', '我们的服务', '我们的服务', '为您量身定制的综合物流解决方案', '阅读更多');

-- Seed 9 Service Cards (en/zh)
INSERT INTO `home_services_list` 
  (`service_key`, `language_code`, `title`, `description`, `image_path`, `link_path`, `icon_name`)
VALUES
  -- 1. LCL Services
  ('lcl', 'en', 'LCL Services', 'HAIXUN operates its own consolidation services on multiple trade routes.', '/fcp.jpg', '/services/lcl', 'Boxes'),
  ('lcl', 'zh', '拼箱服务', '海迅在许多贸易航线上运营自己的拼箱服务。凭借其庞大的拼箱网络，公司能够提供具有竞争力的价格和多种航班选择。', '/fcp.jpg', '/services/lcl', 'Boxes'),
  
  -- 2. FCL Services
  ('fcl', 'en', 'FCL Services', 'HAIXUN owns a fleet of containers, including special equipment.', '/ocean-freight-realistic.jpg', '/services/fcl', 'Ship'),
  ('fcl', 'zh', '整柜服务', '海迅拥有自己的集装箱车队，包括特殊设备，以满足客户的特殊要求，并专注于许多贸易航线。', '/ocean-freight-realistic.jpg', '/services/fcl', 'Ship'),
  
  -- 3. Warehouse Management
  ('warehousing', 'en', 'Warehouse Management', 'HAIXUN is well equipped to handle the warehousing of various commodities including cold storage.', '/warehouse-realistic.jpg', '/services/warehousing', 'Warehouse'),
  ('warehousing', 'zh', '仓储管理', '海迅具备处理各种商品仓储的能力，包括冷藏仓储。', '/warehouse-realistic.jpg', '/services/warehousing', 'Warehouse'),
  
  -- 4. Project Logistics
  ('project-cargo', 'en', 'Project Logistics', 'Specialized handling of oversized, heavy-lift, and complex project cargo.', '/Projectcargofrontbanner.jpg', '/services/project-cargo', 'Package'),
  ('project-cargo', 'zh', '项目物流', '安全及时地处理复杂的大型项目货物。', '/Projectcargofrontbanner.jpg', '/services/project-cargo', 'Package'),
  
  -- 5. Air Shipments
  ('air-freight', 'en', 'Air Shipments', 'HAIXUN can provide customized sea-air & air-sea options to meet customer\'s deadline/timeliness and achieve cost savings.', '/Airfrontbannner.png', '/services/air-freight', 'Plane'),
  ('air-freight', 'zh', '空运', '快速可靠的空运解决方案，将您的业务连接 to 全球市场。', '/Airfrontbannner.png', '/services/air-freight', 'Plane'),
  
  -- 6. Customs Declaration & Inspection
  ('customs-clearance', 'en', 'Customs Declaration & Inspection', 'As one of the leading custom clearing agents, we ensure that all clearance formalities are done in a smooth.', '/customs.jpg', '/services/customs-clearance', 'FileCheck'),
  ('customs-clearance', 'zh', '报关检验', '顺利高效地完成所有海关手续和检验。', '/customs.jpg', '/services/customs-clearance', 'FileCheck'),
  
  -- 7. Import
  ('import', 'en', 'Import', 'Comprehensive import handling services.', '/cfs-realistic.jpg', '/services/import', 'ArrowDownToLine'),
  ('import', 'zh', '进口服务', '全面的进口处理服务。', '/cfs-realistic.jpg', '/services/import', 'ArrowDownToLine'),
  
  -- 8. LCL Consolidation
  ('consolidation', 'en', 'LCL Consolidation', 'Direct export consolidations to key destinations.', '/lcl-realistic.jpg', '/services/consolidation', 'Boxes'),
  ('consolidation', 'zh', '拼箱整合', '直接出口整合到关键目的地。', '/lcl-realistic.jpg', '/services/consolidation', 'Boxes'),
  
  -- 9. OOG Shipments
  ('oog-shipments', 'en', 'OOG Shipments - Inter Island Movements', 'Cargo loading, lashing, survey arrangements for out-of-gauge cargo.', '/project-cargo-realistic.jpg', '/services/oog-shipments', 'Container'),
  ('oog-shipments', 'zh', '超规格货物运输 - 岛际运输', '货物装载、捆扎、勘察安排。', '/project-cargo-realistic.jpg', '/services/oog-shipments', 'Container');

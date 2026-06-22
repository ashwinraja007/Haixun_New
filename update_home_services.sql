-- =========================================================================
-- SQL CODE FOR EDITING HOME PAGE SERVICES SECTION (HEADERS & CARDS)
-- Use this script to update/edit home page services in the future.
-- Supports both English ('en') and Chinese ('zh') languages.
-- =========================================================================

-- -------------------------------------------------------------------------
-- PART 1: UPDATE SECTION HEADERS (overline, title, subtitle, buttons)
-- -------------------------------------------------------------------------

-- 1.1 Update English Section Headers
INSERT INTO `home_services_section` 
  (`language_code`, `overline`, `title`, `subtitle`, `read_more_text`)
VALUES 
  ('en', 'What We Do', 'Our Services', 'Comprehensive logistics solutions tailored to your needs', 'Read More')
ON DUPLICATE KEY UPDATE
  `overline` = VALUES(`overline`),
  `title` = VALUES(`title`),
  `subtitle` = VALUES(`subtitle`),
  `read_more_text` = VALUES(`read_more_text`);

-- 1.2 Update Chinese Section Headers
INSERT INTO `home_services_section` 
  (`language_code`, `overline`, `title`, `subtitle`, `read_more_text`)
VALUES 
  ('zh', '我们的服务', '我们的服务', '为您量身定制的综合物流解决方案', '阅读更多')
ON DUPLICATE KEY UPDATE
  `overline` = VALUES(`overline`),
  `title` = VALUES(`title`),
  `subtitle` = VALUES(`subtitle`),
  `read_more_text` = VALUES(`read_more_text`);


-- -------------------------------------------------------------------------
-- PART 2: UPDATE INDIVIDUAL SERVICE CARDS (en / zh)
-- service_key values: 'lcl', 'fcl', 'warehousing', 'project-cargo', 
--                     'air-freight', 'customs-clearance', 'import', 
--                     'consolidation', 'oog-shipments'
-- -------------------------------------------------------------------------

-- 2.1 LCL SERVICES
-- English Update:
INSERT INTO `home_services_list` 
  (`service_key`, `language_code`, `title`, `description`, `image_path`, `link_path`, `icon_name`)
VALUES 
  ('lcl', 'en', 'LCL Services', 'HAIXUN operates its own consolidation services on multiple trade routes.', '/fcp.jpg', '/services/lcl', 'Boxes')
ON DUPLICATE KEY UPDATE
  `title` = VALUES(`title`), `description` = VALUES(`description`), `image_path` = VALUES(`image_path`), `link_path` = VALUES(`link_path`), `icon_name` = VALUES(`icon_name`);

-- Chinese Update:
INSERT INTO `home_services_list` 
  (`service_key`, `language_code`, `title`, `description`, `image_path`, `link_path`, `icon_name`)
VALUES 
  ('lcl', 'zh', '拼箱服务', '海迅在许多贸易航线上运营自己的拼箱服务。凭借其庞大的拼箱网络，公司能够提供具有竞争力的价格和多种航班选择。', '/fcp.jpg', '/services/lcl', 'Boxes')
ON DUPLICATE KEY UPDATE
  `title` = VALUES(`title`), `description` = VALUES(`description`), `image_path` = VALUES(`image_path`), `link_path` = VALUES(`link_path`), `icon_name` = VALUES(`icon_name`);


-- 2.2 FCL SERVICES
-- English Update:
INSERT INTO `home_services_list` 
  (`service_key`, `language_code`, `title`, `description`, `image_path`, `link_path`, `icon_name`)
VALUES 
  ('fcl', 'en', 'FCL Services', 'HAIXUN owns a fleet of containers, including special equipment.', '/ocean-freight-realistic.jpg', '/services/fcl', 'Ship')
ON DUPLICATE KEY UPDATE
  `title` = VALUES(`title`), `description` = VALUES(`description`), `image_path` = VALUES(`image_path`), `link_path` = VALUES(`link_path`), `icon_name` = VALUES(`icon_name`);

-- Chinese Update:
INSERT INTO `home_services_list` 
  (`service_key`, `language_code`, `title`, `description`, `image_path`, `link_path`, `icon_name`)
VALUES 
  ('fcl', 'zh', '整柜服务', '海迅拥有自己的集装箱车队，包括特殊设备，以满足客户的特殊要求，并专注于许多贸易航线。', '/ocean-freight-realistic.jpg', '/services/fcl', 'Ship')
ON DUPLICATE KEY UPDATE
  `title` = VALUES(`title`), `description` = VALUES(`description`), `image_path` = VALUES(`image_path`), `link_path` = VALUES(`link_path`), `icon_name` = VALUES(`icon_name`);


-- 2.3 WAREHOUSE MANAGEMENT
-- English Update:
INSERT INTO `home_services_list` 
  (`service_key`, `language_code`, `title`, `description`, `image_path`, `link_path`, `icon_name`)
VALUES 
  ('warehousing', 'en', 'Warehouse Management', 'HAIXUN is well equipped to handle the warehousing of various commodities including cold storage.', '/warehouse-realistic.jpg', '/services/warehousing', 'Warehouse')
ON DUPLICATE KEY UPDATE
  `title` = VALUES(`title`), `description` = VALUES(`description`), `image_path` = VALUES(`image_path`), `link_path` = VALUES(`link_path`), `icon_name` = VALUES(`icon_name`);

-- Chinese Update:
INSERT INTO `home_services_list` 
  (`service_key`, `language_code`, `title`, `description`, `image_path`, `link_path`, `icon_name`)
VALUES 
  ('warehousing', 'zh', '仓储管理', '海迅具备处理各种商品仓储的能力，包括冷藏仓储。', '/warehouse-realistic.jpg', '/services/warehousing', 'Warehouse')
ON DUPLICATE KEY UPDATE
  `title` = VALUES(`title`), `description` = VALUES(`description`), `image_path` = VALUES(`image_path`), `link_path` = VALUES(`link_path`), `icon_name` = VALUES(`icon_name`);


-- 2.4 PROJECT LOGISTICS
-- English Update:
INSERT INTO `home_services_list` 
  (`service_key`, `language_code`, `title`, `description`, `image_path`, `link_path`, `icon_name`)
VALUES 
  ('project-cargo', 'en', 'Project Logistics', 'Specialized handling of oversized, heavy-lift, and complex project cargo.', '/Projectcargofrontbanner.jpg', '/services/project-cargo', 'Package')
ON DUPLICATE KEY UPDATE
  `title` = VALUES(`title`), `description` = VALUES(`description`), `image_path` = VALUES(`image_path`), `link_path` = VALUES(`link_path`), `icon_name` = VALUES(`icon_name`);

-- Chinese Update:
INSERT INTO `home_services_list` 
  (`service_key`, `language_code`, `title`, `description`, `image_path`, `link_path`, `icon_name`)
VALUES 
  ('project-cargo', 'zh', '项目物流', '安全及时地处理复杂的大型项目货物。', '/Projectcargofrontbanner.jpg', '/services/project-cargo', 'Package')
ON DUPLICATE KEY UPDATE
  `title` = VALUES(`title`), `description` = VALUES(`description`), `image_path` = VALUES(`image_path`), `link_path` = VALUES(`link_path`), `icon_name` = VALUES(`icon_name`);


-- 2.5 AIR SHIPMENTS
-- English Update:
INSERT INTO `home_services_list` 
  (`service_key`, `language_code`, `title`, `description`, `image_path`, `link_path`, `icon_name`)
VALUES 
  ('air-freight', 'en', 'Air Shipments', 'HAIXUN can provide customized sea-air & air-sea options to meet customer\'s deadline/timeliness and achieve cost savings.', '/Airfrontbannner.png', '/services/air-freight', 'Plane')
ON DUPLICATE KEY UPDATE
  `title` = VALUES(`title`), `description` = VALUES(`description`), `image_path` = VALUES(`image_path`), `link_path` = VALUES(`link_path`), `icon_name` = VALUES(`icon_name`);

-- Chinese Update:
INSERT INTO `home_services_list` 
  (`service_key`, `language_code`, `title`, `description`, `image_path`, `link_path`, `icon_name`)
VALUES 
  ('air-freight', 'zh', '空运', '快速可靠的空运解决方案，将您的业务连接 to 全球市场。', '/Airfrontbannner.png', '/services/air-freight', 'Plane')
ON DUPLICATE KEY UPDATE
  `title` = VALUES(`title`), `description` = VALUES(`description`), `image_path` = VALUES(`image_path`), `link_path` = VALUES(`link_path`), `icon_name` = VALUES(`icon_name`);


-- 2.6 CUSTOMS DECLARATION & INSPECTION
-- English Update:
INSERT INTO `home_services_list` 
  (`service_key`, `language_code`, `title`, `description`, `image_path`, `link_path`, `icon_name`)
VALUES 
  ('customs-clearance', 'en', 'Customs Declaration & Inspection', 'As one of the leading custom clearing agents, we ensure that all clearance formalities are done in a smooth.', '/customs.jpg', '/services/customs-clearance', 'FileCheck')
ON DUPLICATE KEY UPDATE
  `title` = VALUES(`title`), `description` = VALUES(`description`), `image_path` = VALUES(`image_path`), `link_path` = VALUES(`link_path`), `icon_name` = VALUES(`icon_name`);

-- Chinese Update:
INSERT INTO `home_services_list` 
  (`service_key`, `language_code`, `title`, `description`, `image_path`, `link_path`, `icon_name`)
VALUES 
  ('customs-clearance', 'zh', '报关检验', '顺利高效地完成所有海关手续和检验。', '/customs.jpg', '/services/customs-clearance', 'FileCheck')
ON DUPLICATE KEY UPDATE
  `title` = VALUES(`title`), `description` = VALUES(`description`), `image_path` = VALUES(`image_path`), `link_path` = VALUES(`link_path`), `icon_name` = VALUES(`icon_name`);


-- 2.7 IMPORT
-- English Update:
INSERT INTO `home_services_list` 
  (`service_key`, `language_code`, `title`, `description`, `image_path`, `link_path`, `icon_name`)
VALUES 
  ('import', 'en', 'Import', 'Comprehensive import handling services.', '/cfs-realistic.jpg', '/services/import', 'ArrowDownToLine')
ON DUPLICATE KEY UPDATE
  `title` = VALUES(`title`), `description` = VALUES(`description`), `image_path` = VALUES(`image_path`), `link_path` = VALUES(`link_path`), `icon_name` = VALUES(`icon_name`);

-- Chinese Update:
INSERT INTO `home_services_list` 
  (`service_key`, `language_code`, `title`, `description`, `image_path`, `link_path`, `icon_name`)
VALUES 
  ('import', 'zh', '进口服务', '全面的进口处理服务。', '/cfs-realistic.jpg', '/services/import', 'ArrowDownToLine')
ON DUPLICATE KEY UPDATE
  `title` = VALUES(`title`), `description` = VALUES(`description`), `image_path` = VALUES(`image_path`), `link_path` = VALUES(`link_path`), `icon_name` = VALUES(`icon_name`);


-- 2.8 LCL CONSOLIDATION
-- English Update:
INSERT INTO `home_services_list` 
  (`service_key`, `language_code`, `title`, `description`, `image_path`, `link_path`, `icon_name`)
VALUES 
  ('consolidation', 'en', 'LCL Consolidation', 'Direct export consolidations to key destinations.', '/lcl-realistic.jpg', '/services/consolidation', 'Boxes')
ON DUPLICATE KEY UPDATE
  `title` = VALUES(`title`), `description` = VALUES(`description`), `image_path` = VALUES(`image_path`), `link_path` = VALUES(`link_path`), `icon_name` = VALUES(`icon_name`);

-- Chinese Update:
INSERT INTO `home_services_list` 
  (`service_key`, `language_code`, `title`, `description`, `image_path`, `link_path`, `icon_name`)
VALUES 
  ('consolidation', 'zh', '拼箱整合', '直接出口整合到关键目的地。', '/lcl-realistic.jpg', '/services/consolidation', 'Boxes')
ON DUPLICATE KEY UPDATE
  `title` = VALUES(`title`), `description` = VALUES(`description`), `image_path` = VALUES(`image_path`), `link_path` = VALUES(`link_path`), `icon_name` = VALUES(`icon_name`);


-- 2.9 OOG SHIPMENTS - INTER ISLAND MOVEMENTS
-- English Update:
INSERT INTO `home_services_list` 
  (`service_key`, `language_code`, `title`, `description`, `image_path`, `link_path`, `icon_name`)
VALUES 
  ('oog-shipments', 'en', 'OOG Shipments - Inter Island Movements', 'Cargo loading, lashing, survey arrangements for out-of-gauge cargo.', '/project-cargo-realistic.jpg', '/services/oog-shipments', 'Container')
ON DUPLICATE KEY UPDATE
  `title` = VALUES(`title`), `description` = VALUES(`description`), `image_path` = VALUES(`image_path`), `link_path` = VALUES(`link_path`), `icon_name` = VALUES(`icon_name`);

-- Chinese Update:
INSERT INTO `home_services_list` 
  (`service_key`, `language_code`, `title`, `description`, `image_path`, `link_path`, `icon_name`)
VALUES 
  ('oog-shipments', 'zh', '超规格货物运输 - 岛际运输', '货物装载、捆扎、勘察安排。', '/project-cargo-realistic.jpg', '/services/oog-shipments', 'Container')
ON DUPLICATE KEY UPDATE
  `title` = VALUES(`title`), `description` = VALUES(`description`), `image_path` = VALUES(`image_path`), `link_path` = VALUES(`link_path`), `icon_name` = VALUES(`icon_name`);

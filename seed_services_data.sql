-- ==========================================
-- 1. SETUP TABLES
-- ==========================================

-- Table structure for service_details (Detailed pages content)
CREATE TABLE IF NOT EXISTS `service_details` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `service_key` VARCHAR(50) NOT NULL,
  `language_code` VARCHAR(10) NOT NULL,
  `hero_image` VARCHAR(255),
  `hero_title` VARCHAR(255),
  `hero_tagline` TEXT,
  `main_image` VARCHAR(255),
  `description_title` VARCHAR(255),
  `content1` TEXT,
  `content2` TEXT,
  `content3` TEXT,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY `unique_service_lang` (`service_key`, `language_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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


-- ==========================================
-- 2. SEED DATA - service_details
-- ==========================================

DELETE FROM `service_details`;

INSERT INTO `service_details` 
  (`service_key`, `language_code`, `hero_image`, `hero_title`, `hero_tagline`, `main_image`, `description_title`, `content1`, `content2`, `content3`)
VALUES
  -- LCL (en/zh)
  ('lcl', 'en', '/servicepagehero.jpg', 'LCL Services', 'Flexible Less-Than-Container Load solutions tailored for your partial shipments.', '/lcl1.JPG', 'Description', 
   'HAIXUN operate own consolidation service on many trade routes. With its vast network of consolidators, the company is able to provide competitive price with multiple options of sailing.', 
   'With regular consolidation boxes to important trade lanes, the company has the advantage of accommodating cargo which requires timely deliveries.', 
   'HAIXUN Provide complete transparency of all the pricing at the origin, destination and ocean freight charges.'),
  ('lcl', 'zh', '/servicepagehero.jpg', '拼箱服务', '灵活的拼箱解决方案，为您的部分货物提供全球覆盖。', '/lcl1.JPG', '服务介绍', 
   '海迅在许多贸易航线上运营自己的拼箱服务。凭借其庞大的拼箱网络，公司能够提供具有竞争力的价格和多种航班选择。', 
   '通过定期拼箱服务至重要贸易航线，公司具有容纳需要及时交付货物的优势。', 
   '海迅提供所有起运地、目的地和海运费用的完全透明定价。'),

  -- FCL (en/zh)
  ('fcl', 'en', '/fclhero.jpg', 'FCL Services', 'Full Container Load shipping solutions with dedicated containers.', '/container.jpg', 'Description', 
   'HAIXUN has own fleet of containers including special equipment''s to accommodate special requirements of customers and specializes in many trade lanes.', 
   'Being sea freight professionals with vast experience in the field helps to match frequent sailing and flexible service options. Multiple carrier options on any trade route with contracted rates helps to secure the space, allocation, timing, pricing and frequency of your shipments.', 
   'FCL is the most optimized container shipping way regarding cost, volume and weight of the cargo. We take special care at each step of the process which involves fixing contract pricing with carriers, reserving space, make booking, picking up empty container at the container depot, loading at shipper facility, transporting by truck / rail to the port and vessel loading, monitor vessel schedule till final delivery to consignee.\n\nFor import bookings we engage our overseas partners in the absence of our own network and monitor each steps and keep our customers / consignees informed at all stages.'),
  ('fcl', 'zh', '/fclhero.jpg', '整柜服务', '整柜运输解决方案，为您的货物提供专用集装箱。', '/container.jpg', '服务介绍', 
   '海迅拥有自己的集装箱车队，包括特殊设备，以满足客户的特殊要求，并专注于许多贸易航线。', 
   '作为拥有丰富海运经验的专业人士，我们能够匹配频繁的航班和灵活的服务选项。任何贸易航线上的多承运商选项以及合同费率，有助于确保您货物的舱位、分配、时间、价格和频率。', 
   '整箱是关于成本、体积和货物重量最优化的集装箱运输方式。我们在每个环节都特别注意，包括与承运商确定合同价格、预订舱位、下单、在集装箱堆场提取空箱、在发货人设施装货、通过卡车/铁路运输到港口和装船、监控船期直至最终交付给收货人。\n\n对于进口订舱，在没有我们自己网络的情况下，我们会联系海外合作伙伴，并监控每个步骤，让我们的客户/收货人在各个阶段都能获得信息。'),

  -- WAREHOUSING (en/zh)
  ('warehousing', 'en', '/servicepagehero.jpg', 'Warehouse Management', 'Modern warehousing solutions with advanced inventory management.', '/warehousing.png', 'Description', 
   'HAIXUN is well equipped to handle the warehousing of various commodities including cold storage.', 
   'Warehouse management is a key part of the supply chain and primarily aims to control the movement and storage of materials within a warehouse and process the associated transactions including shipping, receiving, put away and picking. With visibility in to processes that proceed and follow the supply chain link, your warehouse will become an accelerator and not a road block to drive greater profitability and customer satisfaction.', 
   'The objective of WM is to handle the receipts of stock and manage supplies. WM today is part of supply chain management and also demand management. It also covers the container storage, loading and unloading. An efficient WM gives a cutting edge to retail chain distribution.\n\nThe company identifies the customer needs and assist to handle in the best possible manner. The company has expertise in handling vanning and devanning of consolidation cargo and arranges to distribute/deliver to respective parties from the warehouse which delivers full satisfaction to its customers.\n\nWith its network in domestic and global market, HX can identify the right kind of warehouse depending on customer''s requirement based on cost effective, storage specific, commodity specific and proximity specific needs.'),
  ('warehousing', 'zh', '/servicepagehero.jpg', '仓储管理', '现代化仓储解决方案，配备先进的库存管理。', '/warehousing.png', '服务介绍', 
   '海迅具备处理各种商品仓储的能力，包括冷藏仓储。', 
   '仓储管理是供应链的关键部分，主要目的是控制仓库内物料的移动和存储，并处理相关交易，包括发货、收货、入库和拣货。通过对供应链前后环节流程的可见性，您的仓库将成为提高盈利能力和客户满意度的加速器，而不是障碍。', 
   '仓储管理的目标是处理库存收据和管理供应。如今的仓储管理是供应链管理和需求管理的一部分。它还涵盖集装箱存储、装卸。高效的仓储管理为零售连锁配送提供竞争优势。\n\n公司识别客户需求并以最佳方式协助处理。公司在处理拼箱货物的装箱和拆箱方面拥有专业知识，并安排从仓库向各方配送/交付，为客户提供完全满意的服务。\n\n凭借在国内和全球市场的网络，海迅可以根据客户的需求，从成本效益、存储特定、商品特定 and 位置特定的角度，识别合适的仓库类型。'),

  -- PROJECT LOGISTICS (en/zh)
  ('project-cargo', 'en', '/servicepagehero.jpg', 'Project Logistics', 'Expert handling of oversized and complex project cargo.', '/projectcargo.png', 'Description', 
   'With Dedicated project division having experts in the field inherited from major project handlers.', 
   'HAIXUN is well equipped to handle all kinds of special and complex project cargoes including the one which needs to be handled using floating cranes.', 
   'The expert team is well familiar handling the special and complex over-width and over-height cargo right from the ex-works until the door delivery smoothly and safely. Breakbulk handling experts have the right kind of strategy and contacts from the load point to the destination point and arrange for the right kind of resource as it requires more manpower and handling equipment.\n\nThe project are well studied and all costs are done in a very transparent manner wherein the customers know the exact costing which is important for their projects.'),
  ('project-cargo', 'zh', '/servicepagehero.jpg', '项目物流', '专业处理超大和复杂的项目货物。', '/projectcargo.png', '服务介绍', 
   '拥有专门的项目部门，配备从主要项目处理商继承的该领域专家。', 
   '海迅具备处理各种特殊和复杂项目货物的能力，包括需要使用浮吊处理的货物。', 
   '专家团队非常熟悉处理特殊和复杂的超宽、超高货物，从出厂到门到门交付，确保顺利安全。散杂货处理专家拥有从装货点到目的地点的正确策略和联系，并安排所需的正确资源，因为这需要更多的人力和搬运设备。\n\n项目经过充分研究，所有成本以非常透明的方式完成，客户可以了解确切的成本，这对他们的项目非常重要。'),

  -- AIR SHIPMENTS (en/zh)
  ('air-freight', 'en', '/servicepagehero.jpg', 'Air Shipments', 'Fast and reliable air cargo solutions.', '/loadingaircraft.jpg', 'Air Shipments', 
   'HAIXUN can provide customized sea-air & air-sea options to meet customer''s deadline/timeliness and achieve cost savings.', 
   'The company handles the airfreight consolidation on many major routes through its efficient worldwide network.', 
   ''),
  ('air-freight', 'zh', '/servicepagehero.jpg', '空运', '快速可靠的空运解决方案。', '/loadingaircraft.jpg', '空运服务', 
   '海迅可以提供定制的海空联运和空海联运选项，以满足客户的截止日期/时效性要求并实现成本节约。', 
   '公司通过其高效的全球网络，在许多主要航线上处理空运拼箱业务。', 
   ''),

  -- CUSTOMS DECLARATION & INSPECTION (en/zh)
  ('customs-clearance', 'en', '/servicepagehero.jpg', 'Customs Declaration & Inspection', 'Professional customs brokerage services.', '/customclearance.png', 'Customs Declaration & Inspection', 
   'As one of the leading custom clearing agents, we ensure that all clearance formalities are done in a smooth and easy manner so that all our customers receive their goods on time.', 
   'Our customs brokers help ease import and export regulations and all paperwork related to trade compliances and procedures to ensure that your consignments via sea, land and air leave on time.', 
   ''),
  ('customs-clearance', 'zh', '/servicepagehero.jpg', '报关检验', '专业的报关服务。', '/customclearance.png', '报关检验', 
   '作为领先的报关代理之一，我们确保所有清关手续以顺利便捷的方式完成，使所有客户能够按时收到货物。', 
   '我们的报关员帮助简化进出口法规以及与贸易合规和程序相关的所有文件，确保您通过海、陆、空运输的货物按时离港。', 
   ''),

  -- IMPORT (en/zh)
  ('import', 'en', '/servicepagehero.jpg', 'Import', 'End-to-end import solutions.', '/importhero1.jpg', 'Import', 
   '总用地面积：5220㎡', 
   '总建筑面积：44525㎡\n容积率：7.08', 
   '该项目位于深圳南头半岛东南部，南临望海路，北靠蛇口老街，西为海韵路，东为规划道路，向南面向大海，向北近2号线地铁口。规划建成为商业高级商务写字楼及大型购物中心，周围交通便利，各类配套设施完善，景观资源丰富，发展前景广阔。'),
  ('import', 'zh', '/servicepagehero.jpg', '进口服务', '端到端进口解决方案。', '/importhero1.jpg', '进口服务', 
   '总用地面积：5220㎡', 
   '总建筑面积：44525㎡\n容积率：7.08', 
   '该项目位于深圳南头半岛东南部，南临望海路，北靠蛇口老街，西为海韵路，东为规划道路，向南面向大海，向北近2号线地铁口。规划建成为商业高级商务写字楼及大型购物中心，周围交通便利，各类配套设施完善，景观资源丰富，发展前景广阔。'),

  -- LCL CONSOLIDATION (en/zh)
  ('consolidation', 'en', '/servicepagehero.jpg', 'LCL Consolidation', 'Cost-effective cargo consolidation services.', '/consolidationmini.jpg', 'LCL Consolidation', 
   'Export - Direct Consol to Nava Sheva Connecting\nICD PPG, ICD Ludhiana, ICD Garhiharsru, ICD Ahmedabad', 
   'Export - Direct Consol\nSingapore, Colombo, Karachi', 
   'Export Consol Via Singapore Hub to\nIndia, Middle East, Bangladesh, Maldives, Karachi, USA, Europe Ports, Australia\n\nImport Consolidation - Via Singapore Hub\nAsia, Middle East, USA, Europe\n\nFacilities\nLCL Consolidation / Deconsolidation Warehouse, Packing and Value Added Services'),
  ('consolidation', 'zh', '/servicepagehero.jpg', '拼箱整合', '经济高效的货物整合服务。', '/consolidationmini.jpg', '拼箱整合', 
   '出口 - 直接整合至纳瓦谢瓦连接\nICD PPG、ICD 卢迪亚纳、ICD 加尔希哈斯鲁、ICD 艾哈迈达巴德', 
   '出口 - 直接整合\n新加坡、科伦坡、卡拉奇', 
   '经新加坡枢纽出口整合至\n印度、中东、孟加拉国、马尔代夫、卡拉奇、美国、欧洲港口、澳大利亚\n\n进口整合 - 经新加坡枢纽\n亚洲、中东、美国、欧洲\n\n设施\n拼箱整合/拆箱仓库、包装和增值服务'),

  -- OOG SHIPMENTS (en/zh)
  ('oog-shipments', 'en', '/servicepagehero.jpg', 'OOG Shipments - Inter Island Movements', 'Specialized handling of out-of-gauge cargo.', '/oogbanner.jpg', 'OOG Shipments - Inter Island Movements', 
   'Services Offered:', 
   '• Cargo Loading\n• Lashing\n• Surveyor\n• Inter Island Movement to Main Ports\n• Export & Import Handling\n• Ocean Freight\n• Warehouse and Yard Facility\n• Crane and Container Handling Equipment\'s\n• Import Stripping and Domestic Movements', 
   ''),
  ('oog-shipments', 'zh', '/servicepagehero.jpg', '超规格货物运输 - 岛际运输', '专业处理超规格货物。', '/oogbanner.jpg', '超规格货物运输 - 岛际运输', 
   '提供的服务：', 
   '• 货物装载\n• 捆扎\n• 验船师\n• 至主要港口的岛际运输\n• 进出口处理\n• 海运\n• 仓库和堆场设施\n• 起重机和集装箱搬运设备\n• 进口拆箱和国内运输', 
   '');


-- ==========================================
-- 3. SEED DATA - home_services_section
-- ==========================================

DELETE FROM `home_services_section`;

INSERT INTO `home_services_section` 
  (`language_code`, `overline`, `title`, `subtitle`, `read_more_text`)
VALUES
  ('en', 'What We Do', 'Our Services', 'Comprehensive logistics solutions tailored to your needs', 'Read More'),
  ('zh', '我们的服务', '我们的服务', '为您量身定制的综合物流解决方案', '阅读更多');


-- ==========================================
-- 4. SEED DATA - home_services_list
-- ==========================================

DELETE FROM `home_services_list`;

INSERT INTO `home_services_list` 
  (`service_key`, `language_code`, `title`, `description`, `image_path`, `link_path`, `icon_name`)
VALUES
  -- LCL (en/zh)
  ('lcl', 'en', 'LCL Services', 'HAIXUN operates its own consolidation services on multiple trade routes.', '/fcp.jpg', '/services/lcl', 'Boxes'),
  ('lcl', 'zh', '拼箱服务', '海迅在许多贸易航线上运营自己的拼箱服务。凭借其庞大的拼箱网络，公司能够提供具有竞争力的价格和多种航班选择。', '/fcp.jpg', '/services/lcl', 'Boxes'),
  
  -- FCL (en/zh)
  ('fcl', 'en', 'FCL Services', 'HAIXUN owns a fleet of containers, including special equipment.', '/ocean-freight-realistic.jpg', '/services/fcl', 'Ship'),
  ('fcl', 'zh', '整柜服务', '海迅拥有自己的集装箱车队，包括特殊设备，以满足客户的特殊要求，并专注于许多贸易航线。', '/ocean-freight-realistic.jpg', '/services/fcl', 'Ship'),
  
  -- Warehouse Management (en/zh)
  ('warehouse', 'en', 'Warehouse Management', 'HAIXUN is well equipped to handle the warehousing of various commodities including cold storage.', '/warehouse-realistic.jpg', '/services/warehousing', 'Warehouse'),
  ('warehouse', 'zh', '仓储管理', '海迅具备处理各种商品仓储的能力，包括冷藏仓储。', '/warehouse-realistic.jpg', '/services/warehousing', 'Warehouse'),
  
  -- Project Logistics (en/zh)
  ('project', 'en', 'Project Logistics', 'Specialized handling of oversized, heavy-lift, and complex project cargo.', '/Projectcargofrontbanner.jpg', '/services/project-cargo', 'Package'),
  ('project', 'zh', '项目物流', '安全及时地处理复杂的大型项目货物。', '/Projectcargofrontbanner.jpg', '/services/project-cargo', 'Package'),
  
  -- Air Shipments (en/zh)
  ('air', 'en', 'Air Shipments', 'HAIXUN can provide customized sea-air & air-sea options to meet customer''s deadline/timeliness and achieve cost savings.', '/Airfrontbannner.png', '/services/air-freight', 'Plane'),
  ('air', 'zh', '空运', '快速可靠的空运解决方案，将您的业务连接 to 全球市场。', '/Airfrontbannner.png', '/services/air-freight', 'Plane'),
  
  -- Customs Declaration & Inspection (en/zh)
  ('customs', 'en', 'Customs Declaration & Inspection', 'As one of the leading custom clearing agents, we ensure that all clearance formalities are done in a smooth.', '/customs.jpg', '/services/customs-clearance', 'FileCheck'),
  ('customs', 'zh', '报关检验', '顺利高效地完成所有海关手续和检验。', '/customs.jpg', '/services/customs-clearance', 'FileCheck'),
  
  -- Import (en/zh)
  ('import', 'en', 'Import', 'Comprehensive import handling services.', '/cfs-realistic.jpg', '/services/import', 'ArrowDownToLine'),
  ('import', 'zh', '进口服务', '全面的进口处理服务。', '/cfs-realistic.jpg', '/services/import', 'ArrowDownToLine'),
  
  -- LCL Consolidation (en/zh)
  ('consolidation', 'en', 'LCL Consolidation', 'Direct export consolidations to key destinations.', '/lcl-realistic.jpg', '/services/consolidation', 'Boxes'),
  ('consolidation', 'zh', '拼箱整合', '直接出口整合到关键目的地。', '/lcl-realistic.jpg', '/services/consolidation', 'Boxes'),
  
  -- OOG Shipments (en/zh)
  ('oog', 'en', 'OOG Shipments - Inter Island Movements', 'Cargo loading, lashing, survey arrangements for out-of-gauge cargo.', '/project-cargo-realistic.jpg', '/services/oog-shipments', 'Container'),
  ('oog', 'zh', '超规格货物运输 - 岛际运输', '货物装载、捆扎、勘察安排。', '/project-cargo-realistic.jpg', '/services/oog-shipments', 'Container');

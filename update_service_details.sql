-- =========================================================================
-- SQL CODE FOR EDITING INDIVIDUAL SERVICE DETAIL PAGES
-- Use this script to update/edit any of the 9 service detailed pages in the future.
-- Supports both English ('en') and Chinese ('zh') languages.
-- Highlight option: Wrap text in **bold** or <b>bold</b> to render it bold on the page.
-- =========================================================================

-- -------------------------------------------------------------------------
-- 1. LCL SERVICES
-- -------------------------------------------------------------------------
-- English Update:
INSERT INTO `service_details` 
  (`service_key`, `language_code`, `hero_image`, `hero_title`, `hero_tagline`, `main_image`, `description_title`, `content1`, `content2`, `content3`)
VALUES 
  ('lcl', 'en', '/servicepagehero.jpg', 'LCL Services', 'Flexible Less-Than-Container Load solutions tailored for your partial shipments.', '/lcl1.JPG', 'Description', 
   'HAIXUN operate own consolidation service on many trade routes. With its vast network of consolidators, the company is able to provide competitive price with multiple options of sailing.', 
   'With regular consolidation boxes to important trade lanes, the company has the advantage of accommodating cargo which requires timely deliveries.', 
   'HAIXUN Provide complete transparency of all the pricing at the origin, destination and ocean freight charges.')
ON DUPLICATE KEY UPDATE
  `hero_image` = VALUES(`hero_image`), `hero_title` = VALUES(`hero_title`), `hero_tagline` = VALUES(`hero_tagline`), `main_image` = VALUES(`main_image`), `description_title` = VALUES(`description_title`), `content1` = VALUES(`content1`), `content2` = VALUES(`content2`), `content3` = VALUES(`content3`);

-- Chinese Update:
INSERT INTO `service_details` 
  (`service_key`, `language_code`, `hero_image`, `hero_title`, `hero_tagline`, `main_image`, `description_title`, `content1`, `content2`, `content3`)
VALUES 
  ('lcl', 'zh', '/servicepagehero.jpg', '拼箱服务', '灵活的拼箱解决方案，为您的部分货物提供全球覆盖。', '/lcl1.JPG', '服务介绍', 
   '海迅在许多贸易航线上运营自己的拼箱服务。凭借其庞大的拼箱网络，公司能够提供具有竞争力的价格和多种航班选择。', 
   '通过定期拼箱服务至重要贸易航线，公司具有容纳需要及时交付货物的优势。', 
   '海迅提供所有起运地、目的地和海运费用的完全透明定价。')
ON DUPLICATE KEY UPDATE
  `hero_image` = VALUES(`hero_image`), `hero_title` = VALUES(`hero_title`), `hero_tagline` = VALUES(`hero_tagline`), `main_image` = VALUES(`main_image`), `description_title` = VALUES(`description_title`), `content1` = VALUES(`content1`), `content2` = VALUES(`content2`), `content3` = VALUES(`content3`);


-- -------------------------------------------------------------------------
-- 2. FCL SERVICES
-- -------------------------------------------------------------------------
-- English Update:
INSERT INTO `service_details` 
  (`service_key`, `language_code`, `hero_image`, `hero_title`, `hero_tagline`, `main_image`, `description_title`, `content1`, `content2`, `content3`)
VALUES 
  ('fcl', 'en', '/fclhero.jpg', 'FCL Services', 'Full Container Load shipping solutions with dedicated containers.', '/container.jpg', 'Description', 
   'HAIXUN has own fleet of containers including special equipment''s to accommodate special requirements of customers and specializes in many trade lanes.', 
   'Being sea freight professionals with vast experience in the field helps to match frequent sailing and flexible service options. Multiple carrier options on any trade route with contracted rates helps to secure the space, allocation, timing, pricing and frequency of your shipments.', 
   'FCL is the most optimized container shipping way regarding cost, volume and weight of the cargo. We take special care at each step of the process.')
ON DUPLICATE KEY UPDATE
  `hero_image` = VALUES(`hero_image`), `hero_title` = VALUES(`hero_title`), `hero_tagline` = VALUES(`hero_tagline`), `main_image` = VALUES(`main_image`), `description_title` = VALUES(`description_title`), `content1` = VALUES(`content1`), `content2` = VALUES(`content2`), `content3` = VALUES(`content3`);

-- Chinese Update:
INSERT INTO `service_details` 
  (`service_key`, `language_code`, `hero_image`, `hero_title`, `hero_tagline`, `main_image`, `description_title`, `content1`, `content2`, `content3`)
VALUES 
  ('fcl', 'zh', '/fclhero.jpg', '整柜服务', '整柜运输解决方案，为您的货物提供专用集装箱。', '/container.jpg', '服务介绍', 
   '海迅拥有自己的集装箱车队，包括特殊设备，以满足客户的特殊要求，并专注于许多贸易航线。', 
   '作为拥有丰富海运经验的专业人士，我们能够匹配频繁的航班和灵活的服务选项。', 
   '整箱是关于成本、体积和货物重量最优化的集装箱运输方式。')
ON DUPLICATE KEY UPDATE
  `hero_image` = VALUES(`hero_image`), `hero_title` = VALUES(`hero_title`), `hero_tagline` = VALUES(`hero_tagline`), `main_image` = VALUES(`main_image`), `description_title` = VALUES(`description_title`), `content1` = VALUES(`content1`), `content2` = VALUES(`content2`), `content3` = VALUES(`content3`);


-- -------------------------------------------------------------------------
-- 3. WAREHOUSE MANAGEMENT
-- -------------------------------------------------------------------------
-- English Update:
INSERT INTO `service_details` 
  (`service_key`, `language_code`, `hero_image`, `hero_title`, `hero_tagline`, `main_image`, `description_title`, `content1`, `content2`, `content3`)
VALUES 
  ('warehousing', 'en', '/servicepagehero.jpg', 'Warehouse Management', 'Modern warehousing solutions with advanced inventory management.', '/warehousing.png', 'Description', 
   'HAIXUN is well equipped to handle the warehousing of various commodities including cold storage.', 
   'Warehouse management is a key part of the supply chain and primarily aims to control the movement and storage of materials.', 
   'The objective of WM is to handle the receipts of stock and manage supplies.')
ON DUPLICATE KEY UPDATE
  `hero_image` = VALUES(`hero_image`), `hero_title` = VALUES(`hero_title`), `hero_tagline` = VALUES(`hero_tagline`), `main_image` = VALUES(`main_image`), `description_title` = VALUES(`description_title`), `content1` = VALUES(`content1`), `content2` = VALUES(`content2`), `content3` = VALUES(`content3`);

-- Chinese Update:
INSERT INTO `service_details` 
  (`service_key`, `language_code`, `hero_image`, `hero_title`, `hero_tagline`, `main_image`, `description_title`, `content1`, `content2`, `content3`)
VALUES 
  ('warehousing', 'zh', '/servicepagehero.jpg', '仓储管理', '现代化仓储解决方案，配备先进的库存管理。', '/warehousing.png', '服务介绍', 
   '海迅具备处理各种商品仓储的能力，包括冷藏仓储。', 
   '仓储管理是供应链的关键部分，主要目的是控制仓库内物料的移动和存储。', 
   '仓储管理的目标是处理库存收据和管理供应。')
ON DUPLICATE KEY UPDATE
  `hero_image` = VALUES(`hero_image`), `hero_title` = VALUES(`hero_title`), `hero_tagline` = VALUES(`hero_tagline`), `main_image` = VALUES(`main_image`), `description_title` = VALUES(`description_title`), `content1` = VALUES(`content1`), `content2` = VALUES(`content2`), `content3` = VALUES(`content3`);


-- -------------------------------------------------------------------------
-- 4. PROJECT LOGISTICS
-- -------------------------------------------------------------------------
-- English Update:
INSERT INTO `service_details` 
  (`service_key`, `language_code`, `hero_image`, `hero_title`, `hero_tagline`, `main_image`, `description_title`, `content1`, `content2`, `content3`)
VALUES 
  ('project-cargo', 'en', '/servicepagehero.jpg', 'Project Logistics', 'Expert handling of oversized and complex project cargo.', '/projectcargo.png', 'Description', 
   'With Dedicated project division having experts in the field inherited from major project handlers.', 
   'HAIXUN is well equipped to handle all kinds of special and complex project cargoes.', 
   'The project are well studied and all costs are done in a very transparent manner.')
ON DUPLICATE KEY UPDATE
  `hero_image` = VALUES(`hero_image`), `hero_title` = VALUES(`hero_title`), `hero_tagline` = VALUES(`hero_tagline`), `main_image` = VALUES(`main_image`), `description_title` = VALUES(`description_title`), `content1` = VALUES(`content1`), `content2` = VALUES(`content2`), `content3` = VALUES(`content3`);

-- Chinese Update:
INSERT INTO `service_details` 
  (`service_key`, `language_code`, `hero_image`, `hero_title`, `hero_tagline`, `main_image`, `description_title`, `content1`, `content2`, `content3`)
VALUES 
  ('project-cargo', 'zh', '/servicepagehero.jpg', '项目物流', '专业处理超大和复杂的项目货物。', '/projectcargo.png', '服务介绍', 
   '拥有专门的项目部门，配备从主要项目处理商继承的该领域专家。', 
   '海迅具备处理各种特殊和复杂项目货物的能力。', 
   '项目经过充分研究，所有成本以非常透明的方式完成。')
ON DUPLICATE KEY UPDATE
  `hero_image` = VALUES(`hero_image`), `hero_title` = VALUES(`hero_title`), `hero_tagline` = VALUES(`hero_tagline`), `main_image` = VALUES(`main_image`), `description_title` = VALUES(`description_title`), `content1` = VALUES(`content1`), `content2` = VALUES(`content2`), `content3` = VALUES(`content3`);


-- -------------------------------------------------------------------------
-- 5. AIR SHIPMENTS
-- -------------------------------------------------------------------------
-- English Update:
INSERT INTO `service_details` 
  (`service_key`, `language_code`, `hero_image`, `hero_title`, `hero_tagline`, `main_image`, `description_title`, `content1`, `content2`, `content3`)
VALUES 
  ('air-freight', 'en', '/servicepagehero.jpg', 'Air Shipments', 'Fast and reliable air cargo solutions.', '/loadingaircraft.jpg', 'Air Shipments', 
   'HAIXUN can provide customized sea-air & air-sea options to meet customer''s deadline/timeliness.', 
   'The company handles the airfreight consolidation on many major routes.', 
   '')
ON DUPLICATE KEY UPDATE
  `hero_image` = VALUES(`hero_image`), `hero_title` = VALUES(`hero_title`), `hero_tagline` = VALUES(`hero_tagline`), `main_image` = VALUES(`main_image`), `description_title` = VALUES(`description_title`), `content1` = VALUES(`content1`), `content2` = VALUES(`content2`), `content3` = VALUES(`content3`);

-- Chinese Update:
INSERT INTO `service_details` 
  (`service_key`, `language_code`, `hero_image`, `hero_title`, `hero_tagline`, `main_image`, `description_title`, `content1`, `content2`, `content3`)
VALUES 
  ('air-freight', 'zh', '/servicepagehero.jpg', '空运', '快速可靠的空运解决方案。', '/loadingaircraft.jpg', '空运服务', 
   '海迅可以提供定制的海空联运和空海联运选项，以满足客户的要求。', 
   '公司通过其高效的全球网络，在许多主要航线上处理空运拼箱业务。', 
   '')
ON DUPLICATE KEY UPDATE
  `hero_image` = VALUES(`hero_image`), `hero_title` = VALUES(`hero_title`), `hero_tagline` = VALUES(`hero_tagline`), `main_image` = VALUES(`main_image`), `description_title` = VALUES(`description_title`), `content1` = VALUES(`content1`), `content2` = VALUES(`content2`), `content3` = VALUES(`content3`);


-- -------------------------------------------------------------------------
-- 6. CUSTOMS DECLARATION & INSPECTION
-- -------------------------------------------------------------------------
-- English Update:
INSERT INTO `service_details` 
  (`service_key`, `language_code`, `hero_image`, `hero_title`, `hero_tagline`, `main_image`, `description_title`, `content1`, `content2`, `content3`)
VALUES 
  ('customs-clearance', 'en', '/servicepagehero.jpg', 'Customs Declaration & Inspection', 'Professional customs brokerage services.', '/customclearance.png', 'Customs Declaration & Inspection', 
   'As one of the leading custom clearing agents, we ensure smooth and easy formalities.', 
   'Our customs brokers help ease import and export regulations and all paperwork.', 
   '')
ON DUPLICATE KEY UPDATE
  `hero_image` = VALUES(`hero_image`), `hero_title` = VALUES(`hero_title`), `hero_tagline` = VALUES(`hero_tagline`), `main_image` = VALUES(`main_image`), `description_title` = VALUES(`description_title`), `content1` = VALUES(`content1`), `content2` = VALUES(`content2`), `content3` = VALUES(`content3`);

-- Chinese Update:
INSERT INTO `service_details` 
  (`service_key`, `language_code`, `hero_image`, `hero_title`, `hero_tagline`, `main_image`, `description_title`, `content1`, `content2`, `content3`)
VALUES 
  ('customs-clearance', 'zh', '/servicepagehero.jpg', '报关检验', '专业的报关服务。', '/customclearance.png', '报关检验', 
   '作为领先的报关代理之一，我们确保所有清关手续顺利便捷。', 
   '我们的报关员帮助简化进出口法规以及与贸易合规相关的文件。', 
   '')
ON DUPLICATE KEY UPDATE
  `hero_image` = VALUES(`hero_image`), `hero_title` = VALUES(`hero_title`), `hero_tagline` = VALUES(`hero_tagline`), `main_image` = VALUES(`main_image`), `description_title` = VALUES(`description_title`), `content1` = VALUES(`content1`), `content2` = VALUES(`content2`), `content3` = VALUES(`content3`);


-- -------------------------------------------------------------------------
-- 7. IMPORT
-- -------------------------------------------------------------------------
-- English Update:
INSERT INTO `service_details` 
  (`service_key`, `language_code`, `hero_image`, `hero_title`, `hero_tagline`, `main_image`, `description_title`, `content1`, `content2`, `content3`)
VALUES 
  ('import', 'en', '/servicepagehero.jpg', 'Import', 'End-to-end import solutions.', '/importhero1.jpg', 'Import', 
   'Land Area: 5220 sq.m', 
   'Built Area: 44525 sq.m', 
   'The project is located in southeast of Shekou Shenzhen, next to Sea World and Subway.')
ON DUPLICATE KEY UPDATE
  `hero_image` = VALUES(`hero_image`), `hero_title` = VALUES(`hero_title`), `hero_tagline` = VALUES(`hero_tagline`), `main_image` = VALUES(`main_image`), `description_title` = VALUES(`description_title`), `content1` = VALUES(`content1`), `content2` = VALUES(`content2`), `content3` = VALUES(`content3`);

-- Chinese Update:
INSERT INTO `service_details` 
  (`service_key`, `language_code`, `hero_image`, `hero_title`, `hero_tagline`, `main_image`, `description_title`, `content1`, `content2`, `content3`)
VALUES 
  ('import', 'zh', '/servicepagehero.jpg', '进口服务', '端到端进口解决方案。', '/importhero1.jpg', '进口服务', 
   '总用地面积：5220㎡', 
   '总建筑面积：44525㎡\n容积率：7.08', 
   '该项目位于深圳南头半岛东南部，南临望海路，北靠蛇口老街，景观资源丰富。')
ON DUPLICATE KEY UPDATE
  `hero_image` = VALUES(`hero_image`), `hero_title` = VALUES(`hero_title`), `hero_tagline` = VALUES(`hero_tagline`), `main_image` = VALUES(`main_image`), `description_title` = VALUES(`description_title`), `content1` = VALUES(`content1`), `content2` = VALUES(`content2`), `content3` = VALUES(`content3`);


-- -------------------------------------------------------------------------
-- 8. LCL CONSOLIDATION
-- -------------------------------------------------------------------------
-- English Update:
INSERT INTO `service_details` 
  (`service_key`, `language_code`, `hero_image`, `hero_title`, `hero_tagline`, `main_image`, `description_title`, `content1`, `content2`, `content3`)
VALUES 
  ('consolidation', 'en', '/servicepagehero.jpg', 'LCL Consolidation', 'Cost-effective cargo consolidation services.', '/consolidationmini.jpg', 'LCL Consolidation', 
   'Export - Direct Consol to Nava Sheva Connecting ICD PPG, ICD Ludhiana.', 
   'Export - Direct Consol to Singapore, Colombo, Karachi.', 
   'Export Consol Via Singapore Hub to India, Middle East, Bangladesh, USA, Europe.')
ON DUPLICATE KEY UPDATE
  `hero_image` = VALUES(`hero_image`), `hero_title` = VALUES(`hero_title`), `hero_tagline` = VALUES(`hero_tagline`), `main_image` = VALUES(`main_image`), `description_title` = VALUES(`description_title`), `content1` = VALUES(`content1`), `content2` = VALUES(`content2`), `content3` = VALUES(`content3`);

-- Chinese Update:
INSERT INTO `service_details` 
  (`service_key`, `language_code`, `hero_image`, `hero_title`, `hero_tagline`, `main_image`, `description_title`, `content1`, `content2`, `content3`)
VALUES 
  ('consolidation', 'zh', '/servicepagehero.jpg', '拼箱整合', '经济高效的货物整合服务。', '/consolidationmini.jpg', '拼箱整合', 
   '出口 - 直接整合至纳瓦谢瓦连接 ICD PPG、ICD 卢迪亚纳。', 
   '出口 - 直接整合至新加坡、科伦坡、卡拉奇。', 
   '经新加坡枢纽出口整合至印度、中东、孟加拉国、美国、欧洲。')
ON DUPLICATE KEY UPDATE
  `hero_image` = VALUES(`hero_image`), `hero_title` = VALUES(`hero_title`), `hero_tagline` = VALUES(`hero_tagline`), `main_image` = VALUES(`main_image`), `description_title` = VALUES(`description_title`), `content1` = VALUES(`content1`), `content2` = VALUES(`content2`), `content3` = VALUES(`content3`);


-- -------------------------------------------------------------------------
-- 9. OOG SHIPMENTS - INTER ISLAND MOVEMENTS
-- -------------------------------------------------------------------------
-- English Update:
INSERT INTO `service_details` 
  (`service_key`, `language_code`, `hero_image`, `hero_title`, `hero_tagline`, `main_image`, `description_title`, `content1`, `content2`, `content3`)
VALUES 
  ('oog-shipments', 'en', '/servicepagehero.jpg', 'OOG Shipments - Inter Island Movements', 'Specialized handling of out-of-gauge cargo.', '/oogbanner.jpg', 'OOG Shipments - Inter Island Movements', 
   'Services Offered:', 
   '• Cargo Loading\n• Lashing\n• Surveyor\n• Inter Island Movement to Main Ports', 
   'Crane and Container Handling Equipment.')
ON DUPLICATE KEY UPDATE
  `hero_image` = VALUES(`hero_image`), `hero_title` = VALUES(`hero_title`), `hero_tagline` = VALUES(`hero_tagline`), `main_image` = VALUES(`main_image`), `description_title` = VALUES(`description_title`), `content1` = VALUES(`content1`), `content2` = VALUES(`content2`), `content3` = VALUES(`content3`);

-- Chinese Update:
INSERT INTO `service_details` 
  (`service_key`, `language_code`, `hero_image`, `hero_title`, `hero_tagline`, `main_image`, `description_title`, `content1`, `content2`, `content3`)
VALUES 
  ('oog-shipments', 'zh', '/servicepagehero.jpg', '超规格货物运输 - 岛际运输', '专业处理超规格货物。', '/oogbanner.jpg', '超规格货物运输 - 岛际运输', 
   '提供的服务：', 
   '• 货物装载\n• 捆扎\n• 验船师\n• 至主要港口的岛际运输', 
   '起重机和集装箱搬运设备。')
ON DUPLICATE KEY UPDATE
  `hero_image` = VALUES(`hero_image`), `hero_title` = VALUES(`hero_title`), `hero_tagline` = VALUES(`hero_tagline`), `main_image` = VALUES(`main_image`), `description_title` = VALUES(`description_title`), `content1` = VALUES(`content1`), `content2` = VALUES(`content2`), `content3` = VALUES(`content3`);

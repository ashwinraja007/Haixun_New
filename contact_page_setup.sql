-- -----------------------------------------------------------------------------
-- SQL SEPARATION FOR CONTACT COMPONENT (HOMEPAGE) & CONTACT PAGE (STANDALONE)
-- For Hostinger Remote MySQL Database
-- -----------------------------------------------------------------------------

-- =============================================================================
-- SECTION A: HOME CONTACT COMPONENT (home_contact_form table)
-- =============================================================================

-- 1. Create table for Homepage Contact Component
CREATE TABLE IF NOT EXISTS `home_contact_form` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `language_code` VARCHAR(10) NOT NULL,
  `send_us_mail` VARCHAR(255) DEFAULT NULL,
  `feel_free_to_write` VARCHAR(255) DEFAULT NULL,
  `logistics_desc` TEXT DEFAULT NULL,
  `need_any_help` VARCHAR(255) DEFAULT NULL,
  `get_in_touch_with_us` VARCHAR(255) DEFAULT NULL,
  `have_any_question` VARCHAR(255) DEFAULT NULL,
  `write_us_email` VARCHAR(255) DEFAULT NULL,
  `headquarters` VARCHAR(255) DEFAULT NULL,
  `phone_number` VARCHAR(50) DEFAULT NULL,
  `fax_number` VARCHAR(50) DEFAULT NULL,
  `email_address` VARCHAR(100) DEFAULT NULL,
  `hq_address` TEXT DEFAULT NULL,
  `submit_email` VARCHAR(100) DEFAULT NULL,
  `map_url` VARCHAR(500) DEFAULT 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.9747126781313!2d114.11695999999999!3d22.54262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3403f5bf0884ff7b%3A0xda2e416692e764e2!2sZhaoxin%20Huijin%20Plaza!5e0!3m2!1sen!2sin!4v1764335462682!5m2!1sen!2sin',
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY `unique_lang` (`language_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Seed Default Translation Data for Homepage Contact Component
INSERT INTO `home_contact_form` (
  `language_code`, `send_us_mail`, `feel_free_to_write`, `logistics_desc`, `need_any_help`, 
  `get_in_touch_with_us`, `have_any_question`, `write_us_email`, `headquarters`, 
  `phone_number`, `fax_number`, `email_address`, `hq_address`, `submit_email`, `map_url`
) VALUES 
(
  'en', 
  'Send Us Mail', 
  'Feel Free To Write', 
  'Logistics involves efficient planning and coordination of goods movement.', 
  'Need Any Help?', 
  'Get In Touch With Us!', 
  'Have any question?', 
  'Write us email', 
  'Headquarters', 
  '+86 75582222447', 
  '+86 75582192854', 
  'helen@haixun.co', 
  '13C02, Block A,\nZhaoxin Huijin Plaza 3085 Shennan East Road,\nLuohu, Shenzhen.', 
  'helen@haixun.co', 
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.9747126781313!2d114.11695999999999!3d22.54262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3403f5bf0884ff7b%3A0xda2e416692e764e2!2sZhaoxin%20Huijin%20Plaza!5e0!3m2!1sen!2sin!4v1764335462682!5m2!1sen!2sin'
),
(
  'zh', 
  '发送邮件', 
  '随时联系我们', 
  '物流涉及货物流动的高效规划与协调。', 
  '需要帮助吗？', 
  '与我们取得联系！', 
  '有任何问题？', 
  '给我们发邮件', 
  '总部', 
  '+86 75582222447', 
  '+86 75582192854', 
  'helen@haixun.co', 
  '深圳市罗湖区深南东路3085号\n兆鑫汇金大厦A座13C02', 
  'helen@haixun.co', 
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.9747126781313!2d114.11695999999999!3d22.54262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3403f5bf0884ff7b%3A0xda2e416692e764e2!2sZhaoxin%20Huijin%20Plaza!5e0!3m2!1sen!2sin!4v1764335462682!5m2!1sen!2sin'
)
ON DUPLICATE KEY UPDATE 
  `send_us_mail` = VALUES(`send_us_mail`),
  `feel_free_to_write` = VALUES(`feel_free_to_write`),
  `logistics_desc` = VALUES(`logistics_desc`),
  `need_any_help` = VALUES(`need_any_help`),
  `get_in_touch_with_us` = VALUES(`get_in_touch_with_us`),
  `have_any_question` = VALUES(`have_any_question`),
  `write_us_email` = VALUES(`write_us_email`),
  `headquarters` = VALUES(`headquarters`),
  `phone_number` = VALUES(`phone_number`),
  `fax_number` = VALUES(`fax_number`),
  `email_address` = VALUES(`email_address`),
  `hq_address` = VALUES(`hq_address`),
  `submit_email` = VALUES(`submit_email`),
  `map_url` = VALUES(`map_url`);

-- =============================================================================
-- SECTION B: STANDALONE CONTACT PAGE (contact_page table)
-- =============================================================================

-- 1. Create table for Separate Contact Page
CREATE TABLE IF NOT EXISTS `contact_page` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `language_code` VARCHAR(10) NOT NULL,
  `send_us_mail` VARCHAR(255) DEFAULT NULL,
  `feel_free_to_write` VARCHAR(255) DEFAULT NULL,
  `logistics_desc` TEXT DEFAULT NULL,
  `need_any_help` VARCHAR(255) DEFAULT NULL,
  `get_in_touch_with_us` VARCHAR(255) DEFAULT NULL,
  `have_any_question` VARCHAR(255) DEFAULT NULL,
  `write_us_email` VARCHAR(255) DEFAULT NULL,
  `headquarters` VARCHAR(255) DEFAULT NULL,
  `phone_number` VARCHAR(50) DEFAULT NULL,
  `fax_number` VARCHAR(50) DEFAULT NULL,
  `email_address` VARCHAR(100) DEFAULT NULL,
  `hq_address` TEXT DEFAULT NULL,
  `submit_email` VARCHAR(100) DEFAULT NULL,
  `map_url` VARCHAR(500) DEFAULT 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.9747126781313!2d114.11695999999999!3d22.54262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3403f5bf0884ff7b%3A0xda2e416692e764e2!2sZhaoxin%20Huijin%20Plaza!5e0!3m2!1sen!2sin!4v1764335462682!5m2!1sen!2sin',
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY `unique_lang` (`language_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Seed Default Translation Data for Standalone Contact Page
INSERT INTO `contact_page` (
  `language_code`, `send_us_mail`, `feel_free_to_write`, `logistics_desc`, `need_any_help`, 
  `get_in_touch_with_us`, `have_any_question`, `write_us_email`, `headquarters`, 
  `phone_number`, `fax_number`, `email_address`, `hq_address`, `submit_email`, `map_url`
) VALUES 
(
  'en', 
  'Send Us Mail', 
  'Feel Free To Write', 
  'Logistics involves efficient planning and coordination of goods movement.', 
  'Need Any Help?', 
  'Get In Touch With Us!', 
  'Have any question?', 
  'Write us email', 
  'Headquarters', 
  '+86 75582222447', 
  '+86 75582192854', 
  'helen@haixun.co', 
  '13C02, Block A,\nZhaoxin Huijin Plaza 3085 Shennan East Road,\nLuohu, Shenzhen.', 
  'helen@haixun.co', 
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.9747126781313!2d114.11695999999999!3d22.54262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3403f5bf0884ff7b%3A0xda2e416692e764e2!2sZhaoxin%20Huijin%20Plaza!5e0!3m2!1sen!2sin!4v1764335462682!5m2!1sen!2sin'
),
(
  'zh', 
  '发送邮件', 
  '随时联系我们', 
  '物流涉及货物流动的高效规划与协调。', 
  '需要帮助吗？', 
  '与我们取得联系！', 
  '有任何问题？', 
  '给我们发邮件', 
  '总部', 
  '+86 75582222447', 
  '+86 75582192854', 
  'helen@haixun.co', 
  '深圳市罗湖区深南东路3085号\n兆鑫汇金大厦A座13C02', 
  'helen@haixun.co', 
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.9747126781313!2d114.11695999999999!3d22.54262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3403f5bf0884ff7b%3A0xda2e416692e764e2!2sZhaoxin%20Huijin%20Plaza!5e0!3m2!1sen!2sin!4v1764335462682!5m2!1sen!2sin'
)
ON DUPLICATE KEY UPDATE 
  `send_us_mail` = VALUES(`send_us_mail`),
  `feel_free_to_write` = VALUES(`feel_free_to_write`),
  `logistics_desc` = VALUES(`logistics_desc`),
  `need_any_help` = VALUES(`need_any_help`),
  `get_in_touch_with_us` = VALUES(`get_in_touch_with_us`),
  `have_any_question` = VALUES(`have_any_question`),
  `write_us_email` = VALUES(`write_us_email`),
  `headquarters` = VALUES(`headquarters`),
  `phone_number` = VALUES(`phone_number`),
  `fax_number` = VALUES(`fax_number`),
  `email_address` = VALUES(`email_address`),
  `hq_address` = VALUES(`hq_address`),
  `submit_email` = VALUES(`submit_email`),
  `map_url` = VALUES(`map_url`);

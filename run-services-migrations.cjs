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

const createTableQuery = `
  CREATE TABLE IF NOT EXISTS service_details (
    id INT AUTO_INCREMENT PRIMARY KEY,
    service_key VARCHAR(50) NOT NULL,
    language_code VARCHAR(10) NOT NULL,
    hero_image VARCHAR(255),
    hero_title VARCHAR(255),
    hero_tagline TEXT,
    main_image VARCHAR(255),
    description_title VARCHAR(255),
    content1 TEXT,
    content2 TEXT,
    content3 TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_service_lang (service_key, language_code)
  )
`;

const services = [
  // LCL
  {
    service_key: 'lcl',
    language_code: 'en',
    hero_image: '/servicepagehero.jpg',
    hero_title: 'LCL Services',
    hero_tagline: 'Flexible Less-Than-Container Load solutions tailored for your partial shipments.',
    main_image: '/lcl1.JPG',
    description_title: 'Description',
    content1: 'HAIXUN operate own consolidation service on many trade routes. With its vast network of consolidators, the company is able to provide competitive price with multiple options of sailing.',
    content2: 'With regular consolidation boxes to important trade lanes, the company has the advantage of accommodating cargo which requires timely deliveries.',
    content3: 'HAIXUN Provide complete transparency of all the pricing at the origin, destination and ocean freight charges.'
  },
  {
    service_key: 'lcl',
    language_code: 'zh',
    hero_image: '/servicepagehero.jpg',
    hero_title: '拼箱服务',
    hero_tagline: '灵活的拼箱解决方案，为您的部分货物提供全球覆盖。',
    main_image: '/lcl1.JPG',
    description_title: '服务介绍',
    content1: '海迅在许多贸易航线上运营自己的拼箱服务。凭借其庞大的拼箱网络，公司能够提供具有竞争力的价格和多种航班选择。',
    content2: '通过定期拼箱服务至重要贸易航线，公司具有容纳需要及时交付货物的优势。',
    content3: '海迅提供所有起运地、目的地和海运费用的完全透明定价。'
  },

  // FCL
  {
    service_key: 'fcl',
    language_code: 'en',
    hero_image: '/fclhero.jpg',
    hero_title: 'FCL Services',
    hero_tagline: 'Full Container Load shipping solutions with dedicated containers.',
    main_image: '/container.jpg',
    description_title: 'Description',
    content1: 'HAIXUN has own fleet of containers including special equipment\'s to accommodate special requirements of customers and specializes in many trade lanes.',
    content2: 'Being sea freight professionals with vast experience in the field helps to match frequent sailing and flexible service options. Multiple carrier options on any trade route with contracted rates helps to secure the space, allocation, timing, pricing and frequency of your shipments.',
    content3: 'FCL is the most optimized container shipping way regarding cost, volume and weight of the cargo. We take special care at each step of the process which involves fixing contract pricing with carriers, reserving space, make booking, picking up empty container at the container depot, loading at shipper facility, transporting by truck / rail to the port and vessel loading, monitor vessel schedule till final delivery to consignee.\n\nFor import bookings we engage our overseas partners in the absence of our own network and monitor each steps and keep our customers / consignees informed at all stages.'
  },
  {
    service_key: 'fcl',
    language_code: 'zh',
    hero_image: '/fclhero.jpg',
    hero_title: '整柜服务',
    hero_tagline: '整柜运输解决方案，为您的货物提供专用集装箱。',
    main_image: '/container.jpg',
    description_title: '服务介绍',
    content1: '海迅拥有自己的集装箱车队，包括特殊设备，以满足客户的特殊要求，并专注于许多贸易航线。',
    content2: '作为拥有丰富海运经验的专业人士，我们能够匹配频繁的航班和灵活的服务选项。任何贸易航线上的多承运商选项以及合同费率，有助于确保您货物的舱位、分配、时间、价格和频率。',
    content3: '整箱是关于成本、体积和货物重量最优化的集装箱运输方式。我们在每个环节都特别注意，包括与承运商确定合同价格、预订舱位、下单、在集装箱堆场提取空箱、在发货人设施装货、通过卡车/铁路运输到港口和装船、监控船期直至最终交付给收货人。\n\n对于进口订舱，在没有我们自己网络的情况下，我们会联系海外合作伙伴，并监控每个步骤，让我们的客户/收货人在各个阶段都能获得信息。'
  },

  // WAREHOUSING
  {
    service_key: 'warehousing',
    language_code: 'en',
    hero_image: '/servicepagehero.jpg',
    hero_title: 'Warehouse Management',
    hero_tagline: 'Modern warehousing solutions with advanced inventory management.',
    main_image: '/warehousing.png',
    description_title: 'Description',
    content1: 'HAIXUN is well equipped to handle the warehousing of various commodities including cold storage.',
    content2: 'Warehouse management is a key part of the supply chain and primarily aims to control the movement and storage of materials within a warehouse and process the associated transactions including shipping, receiving, put away and picking. With visibility in to processes that proceed and follow the supply chain link, your warehouse will become an accelerator and not a road block to drive greater profitability and customer satisfaction.',
    content3: 'The objective of WM is to handle the receipts of stock and manage supplies. WM today is part of supply chain management and also demand management. It also covers the container storage, loading and unloading. An efficient WM gives a cutting edge to retail chain distribution.\n\nThe company identifies the customer needs and assist to handle in the best possible manner. The company has expertise in handling vanning and devanning of consolidation cargo and arranges to distribute/deliver to respective parties from the warehouse which delivers full satisfaction to its customers.\n\nWith its network in domestic and global market, HX can identify the right kind of warehouse depending on customer\'s requirement based on cost effective, storage specific, commodity specific and proximity specific needs.'
  },
  {
    service_key: 'warehousing',
    language_code: 'zh',
    hero_image: '/servicepagehero.jpg',
    hero_title: '仓储管理',
    hero_tagline: '现代化仓储解决方案，配备先进的库存管理。',
    main_image: '/warehousing.png',
    description_title: '服务介绍',
    content1: '海迅具备处理各种商品仓储的能力，包括冷藏仓储。',
    content2: '仓储管理是供应链的关键部分，主要目的是控制仓库内物料的移动和存储，并处理相关交易，包括发货、收货、入库和拣货。通过对供应链前后环节流程的可见性，您的仓库将成为提高盈利能力和客户满意度的加速器，而不是障碍。',
    content3: '仓储管理的目标是处理库存收据和管理供应。如今的仓储管理是供应链管理和需求管理的一部分。它还涵盖集装箱存储、装卸。高效的仓储管理为零售连锁配送提供竞争优势。\n\n公司识别客户需求并以最佳方式协助处理。公司在处理拼箱货物的装箱和拆箱方面拥有专业知识，并安排从仓库向各方配送/交付，为客户提供完全满意的服务。\n\n凭借在国内和全球市场的网络，海迅可以根据客户的需求，从成本效益、存储特定、商品特定和位置特定的角度，识别合适的仓库类型。'
  },

  // PROJECT LOGISTICS
  {
    service_key: 'project-cargo',
    language_code: 'en',
    hero_image: '/servicepagehero.jpg',
    hero_title: 'Project Logistics',
    hero_tagline: 'Expert handling of oversized and complex project cargo.',
    main_image: '/projectcargo.png',
    description_title: 'Description',
    content1: 'With Dedicated project division having experts in the field inherited from major project handlers.',
    content2: 'HAIXUN is well equipped to handle all kinds of special and complex project cargoes including the one which needs to be handled using floating cranes.',
    content3: 'The expert team is well familiar handling the special and complex over-width and over-height cargo right from the ex-works until the door delivery smoothly and safely. Breakbulk handling experts have the right kind of strategy and contacts from the load point to the destination point and arrange for the right kind of resource as it requires more manpower and handling equipment.\n\nThe project are well studied and all costs are done in a very transparent manner wherein the customers know the exact costing which is important for their projects.'
  },
  {
    service_key: 'project-cargo',
    language_code: 'zh',
    hero_image: '/servicepagehero.jpg',
    hero_title: '项目物流',
    hero_tagline: '专业处理超大和复杂的项目货物。',
    main_image: '/projectcargo.png',
    description_title: '服务介绍',
    content1: '拥有专门的项目部门，配备从主要项目处理商继承的该领域专家。',
    content2: '海迅具备处理各种特殊和复杂项目货物的能力，包括需要使用浮吊处理的货物。',
    content3: '专家团队非常熟悉处理特殊和复杂的超宽、超高货物，从出厂到门到门交付，确保顺利安全。散杂货处理专家拥有从装货点到目的地点的正确策略和联系，并安排所需的正确资源，因为这需要更多的人力和搬运设备。\n\n项目经过充分研究，所有成本以非常透明的方式完成，客户可以了解确切的成本，这对他们的项目非常重要。'
  },

  // AIR SHIPMENTS
  {
    service_key: 'air-freight',
    language_code: 'en',
    hero_image: '/servicepagehero.jpg',
    hero_title: 'Air Shipments',
    hero_tagline: 'Fast and reliable air cargo solutions.',
    main_image: '/loadingaircraft.jpg',
    description_title: 'Air Shipments',
    content1: 'HAIXUN can provide customized sea-air & air-sea options to meet customer\'s deadline/timeliness and achieve cost savings.',
    content2: 'The company handles the airfreight consolidation on many major routes through its efficient worldwide network.'
  },
  {
    service_key: 'air-freight',
    language_code: 'zh',
    hero_image: '/servicepagehero.jpg',
    hero_title: '空运',
    hero_tagline: '快速可靠的空运解决方案。',
    main_image: '/loadingaircraft.jpg',
    description_title: '空运服务',
    content1: '海迅可以提供定制的海空联运和空海联运选项，以满足客户的截止日期/时效性要求并实现成本节约。',
    content2: '公司通过其高效的全球网络，在许多主要航线上处理空运拼箱业务。'
  },

  // CUSTOMS DECLARATION
  {
    service_key: 'customs-clearance',
    language_code: 'en',
    hero_image: '/servicepagehero.jpg',
    hero_title: 'Customs Declaration & Inspection',
    hero_tagline: 'Professional customs brokerage services.',
    main_image: '/customclearance.png',
    description_title: 'Customs Declaration & Inspection',
    content1: 'As one of the leading custom clearing agents, we ensure that all clearance formalities are done in a smooth and easy manner so that all our customers receive their goods on time.',
    content2: 'Our customs brokers help ease import and export regulations and all paperwork related to trade compliances and procedures to ensure that your consignments via sea, land and air leave on time.'
  },
  {
    service_key: 'customs-clearance',
    language_code: 'zh',
    hero_image: '/servicepagehero.jpg',
    hero_title: '报关检验',
    hero_tagline: '专业的报关服务。',
    main_image: '/customclearance.png',
    description_title: '报关检验',
    content1: '作为领先的报关代理之一，我们确保所有清关手续以顺利便捷的方式完成，使所有客户能够按时收到货物。',
    content2: '我们的报关员帮助简化进出口法规以及与贸易合规 and 程序相关的所有文件，确保您通过海、陆、空运输的货物按时离港。'
  },

  // IMPORT
  {
    service_key: 'import',
    language_code: 'en',
    hero_image: '/servicepagehero.jpg',
    hero_title: 'Import',
    hero_tagline: 'End-to-end import solutions.',
    main_image: '/importhero1.jpg',
    description_title: 'Import',
    content1: '总用地面积：5220㎡',
    content2: '总建筑面积：44525㎡\n容积率：7.08',
    content3: '该项目位于深圳南头半岛东南部，南临望海路，北靠蛇口老街，西为海韵路，东为规划道路，向南面向大海，向北近2号线地铁口。规划建成为商业高级商务写字楼及大型购物中心，周围交通便利，各类配套设施完善，景观资源丰富，发展前景广阔。'
  },
  {
    service_key: 'import',
    language_code: 'zh',
    hero_image: '/servicepagehero.jpg',
    hero_title: '进口服务',
    hero_tagline: '端到端进口解决方案。',
    main_image: '/importhero1.jpg',
    description_title: '进口服务',
    content1: '总用地面积：5220㎡',
    content2: '总建筑面积：44525㎡\n容积率：7.08',
    content3: '该项目位于深圳南头半岛东南部，南临望海路，北靠蛇口老街，西为海韵路，东为规划道路，向南面向大海，向北近2号线地铁口。规划建成为商业高级商务写字楼及大型购物中心，周围交通便利，各类配套设施完善，景观资源丰富，发展前景广阔。'
  },

  // CONSOLIDATION
  {
    service_key: 'consolidation',
    language_code: 'en',
    hero_image: '/servicepagehero.jpg',
    hero_title: 'LCL Consolidation',
    hero_tagline: 'Cost-effective cargo consolidation services.',
    main_image: '/consolidationmini.jpg',
    description_title: 'LCL Consolidation',
    content1: 'Export - Direct Consol to Nava Sheva Connecting\nICD PPG, ICD Ludhiana, ICD Garhiharsru, ICD Ahmedabad',
    content2: 'Export - Direct Consol\nSingapore, Colombo, Karachi',
    content3: 'Export Consol Via Singapore Hub to\nIndia, Middle East, Bangladesh, Maldives, Karachi, USA, Europe Ports, Australia\n\nImport Consolidation - Via Singapore Hub\nAsia, Middle East, USA, Europe\n\nFacilities\nLCL Consolidation / Deconsolidation Warehouse, Packing and Value Added Services'
  },
  {
    service_key: 'consolidation',
    language_code: 'zh',
    hero_image: '/servicepagehero.jpg',
    hero_title: '拼箱整合',
    hero_tagline: '经济高效的货物整合服务。',
    main_image: '/consolidationmini.jpg',
    description_title: '拼箱整合',
    content1: '出口 - 直接整合至纳瓦谢瓦连接\nICD PPG、ICD 卢迪亚纳、ICD 加尔希哈斯鲁、ICD 艾哈迈达巴德',
    content2: '出口 - 直接整合\n新加坡、科伦坡、卡拉奇',
    content3: '经新加坡枢纽出口整合至\n印度、中东、孟加拉国、马尔代夫、卡拉奇、美国、欧洲港口、澳大利亚\n\n进口整合 - 经新加坡枢纽\n亚洲、中东、美国、欧洲\n\n设施\n拼箱整合/拆箱仓库、包装和增值服务'
  },

  // OOG
  {
    service_key: 'oog-shipments',
    language_code: 'en',
    hero_image: '/servicepagehero.jpg',
    hero_title: 'OOG Shipments - Inter Island Movements',
    hero_tagline: 'Specialized handling of out-of-gauge cargo.',
    main_image: '/oogbanner.jpg',
    description_title: 'OOG Shipments - Inter Island Movements',
    content1: 'Services Offered:',
    content2: '• Cargo Loading\n• Lashing\n• Surveyor\n• Inter Island Movement to Main Ports\n• Export & Import Handling\n• Ocean Freight\n• Warehouse and Yard Facility\n• Crane and Container Handling Equipment\'s\n• Import Stripping and Domestic Movements'
  },
  {
    service_key: 'oog-shipments',
    language_code: 'zh',
    hero_image: '/servicepagehero.jpg',
    hero_title: '超规格货物运输 - 岛际运输',
    hero_tagline: '专业处理超规格货物。',
    main_image: '/oogbanner.jpg',
    description_title: '超规格货物运输 - 岛际运输',
    content1: '提供的服务：',
    content2: '• 货物装载\n• 捆扎\n• 验船师\n• 至主要港口的岛际运输\n• 进出口处理\n• 海运\n• 仓库和堆场设施\n• 起重机和集装箱搬运设备\n• 进口拆箱和国内运输'
  }
];

console.log('Starting service details migrations with exact contents...');

const pool = db.promise();

async function run() {
  try {
    // 1. Create table if not exists
    await pool.query(createTableQuery);
    console.log('Table service_details created or already exists.');

    // 2. Clear table
    await pool.query('DELETE FROM service_details');
    console.log('Database table service_details cleared.');
    
    // 3. Insert exact detailed contents
    const insertQuery = `
      INSERT INTO service_details (service_key, language_code, hero_image, hero_title, hero_tagline, main_image, description_title, content1, content2, content3)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    for (const s of services) {
      await pool.query(insertQuery, [
        s.service_key,
        s.language_code,
        s.hero_image,
        s.hero_title,
        s.hero_tagline,
        s.main_image,
        s.description_title,
        s.content1,
        s.content2 || '',
        s.content3 || ''
      ]);
    }
    
    console.log('Seeded service_details table successfully with exact contents!');
    process.exit(0);
  } catch (err) {
    console.error('Migration failed:', err.message);
    process.exit(1);
  }
}

run();

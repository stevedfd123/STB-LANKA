import { ServiceItem, Director, ClientStatement, ActivityItem } from './types';

export const ACTIVITIES_LIST: ActivityItem[] = [
  { name: "PETROLEUM / CRUDE OIL Products", category: "Energy" },
  { name: "Bunker Surveys", category: "Marine" },
  { name: "Draught Surveys", category: "Marine" },
  { name: "Bunker Quantity / ROB Surveys", category: "Marine" },
  { name: "Bunker Fuel Contamination Surveys and Lab Analysis", category: "Laboratory" },
  { name: "Sludge Surveys", category: "Marine" },
  { name: "Edible Oils", category: "Commodities" },
  { name: "Coal", category: "Energy" },
  { name: "Fertilizer / Cement", category: "Commodities" },
  { name: "Scrap", category: "Commodities" },
  { name: "Apparels / Garments", category: "Industrial" },
  { name: "Container Inspections", category: "Logistics" },
  { name: "Commodity Inspections", category: "Commodities" },
  { name: "Bad Order Cargo / Damage / Condition Surveys", category: "Insurance" },
  { name: "Reefer Containers", category: "Logistics" },
  { name: "Bulk / Container Vessels", category: "Marine" },
  { name: "Hull & Machinery", category: "Insurance" },
  { name: "Agricultural Products", category: "Commodities" },
  { name: "Perishable Commodities", category: "Commodities" },
  { name: "Sea Air Movement", category: "Logistics" },
  { name: "Minerals and Metals", category: "Commodities" },
  { name: "Pharmaceuticals", category: "Life Sciences" },
  { name: "Tanktainers / GAS Free Certification", category: "Safety" },
  { name: "Used Machinery Inspections", category: "Industrial" },
  { name: "Laboratory Services", category: "Laboratory" },
  { name: "Factory Supervisions", category: "Industrial" },
  { name: "Factory Assessments", category: "Industrial" },
  { name: "Factory Stock Quality Control", category: "Industrial" }
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "petroleum",
    title: "Petroleum – Crude Oil And Petroleum Products",
    category: "Energy",
    brief: "Discharging, sampling, lab analysis of crude, refined products, and tank calbibrations.",
    description: "Handling, Discharging, Sampling laboratory analysis of Crude Oil, Petroleum Products, HSD Gas Oil Jet Fuel, Kerosene, Naptha Fuel Oil, Lube Oil, Base Oil, Pre-shipment tank calibration, ullage report and tank cleanliness certifications. We attend on behalf of all majors and independents.",
    icon: "Flame"
  },
  {
    id: "bunkering",
    title: "Bunkering and Bunker Surveys",
    category: "Marine",
    brief: "24/7/365 quantity and contamination surveys in major ports Colombo, Galle, Trincomalee, Hambantota.",
    description: "STB offers in port and outer anchorage Bunker Surveys in Colombo. We cover the Galle port and Trincomalee ports as well as at the emerging Port and Newest hub of Maritime Traffic Hambantota. We offer 24 x 7 x 365 days availability.\n\nOn-shore/Off-shore Tank Truck / Barge delivery on supervision on Bunker delivery both calibration of delivery tank truck / Barge tanks as well as in-taking vessels tank quantity and quality drawing of samples – laboratory analysis.",
    icon: "Ship"
  },
  {
    id: "container_inspections",
    title: "Container Inspection & Surveys",
    category: "Logistics",
    brief: "Condition, on/off-hire surveys, IICL repairs supervision, and quality certifications.",
    description: "Surveying Brand New and Second Hand Containers – GPs/HCs, Flat Racks, Open Tops, Reefers machinery PSI standardization, Flexi Tanks, Tanktainers inspections, Gas Free certification and end to end solution for container handling and equipment.\n\nContainer Condition Surveys, damaged container surveys, repair under supervision of IICL Standard Inspectors for long term, one way use containers leased and on-hire / off- hire surveys. We are on the panel of Main Shipping Lines, NVOCC handling, Container Leasing Companies and Depot Operations. We provide attendance for pre-loading of export Containers for leading Shippers in Sri Lanka.",
    icon: "Container"
  },
  {
    id: "bulk_commodities",
    title: "Bulk Commodities Risk Mitigation",
    category: "Commodities",
    brief: "Independent inspection and testing to minimize trading loss during transit or storage.",
    description: "Reducing Commodity Cargo Trading Risk around the world through independent inspection and testing services. We help protect high value bulk commodity cargos, significantly reducing of loss exposure to the trading parties involved. Inspection occurs during critical transportation, custody transfer and storage operations.",
    icon: "Layers"
  },
  {
    id: "tea",
    title: "Tea Quality Assessment & Supervision",
    category: "Commodities",
    brief: "Full-spectrum plantation and factory supervision, packing QC, warehouse inventory, and loading seal verification.",
    description: "TEA – service include factory inspection, and blending, sorting, supervision of Bulk Packeted Tea, Tea Bags, packing quality control, assessment and standardization including stuffing and loading supervision and sealing of containers under supervision of total package.\n\nSTB offer a comprehensive packing warehouse, Tea factory supervision and inventory control for plantation and factory owners.",
    icon: "Leaf"
  },
  {
    id: "agricultural_products",
    title: "Agricultural Products Certification",
    category: "Commodities",
    brief: "Survey and quality assessment of high-volume grains, flour, lentils, sugar, and more.",
    description: "Wheat Flour, Rice, Grains, Lentils, Sugar and other agricultural commodities are included in our inspection spectrum which offers a full range of services.",
    icon: "Sprout"
  },
  {
    id: "perishable_products",
    title: "Perishable Products & Organic Certs",
    category: "Commodities",
    brief: "Temperature monitoring and environmental standard validation for sea/air seafood and species.",
    description: "Fish, Crab, Lobsters, Exotic Spices, Fruits and Vegetables including inspection and attendance, monitoring and temperature at farm gate / production level, Acceptance and Standardization of Bio Organic and environmentally acceptable growing Standard Certification.",
    icon: "Salad"
  },
  {
    id: "edible_oils",
    title: "Edible Oils Shipping & Analysis",
    category: "Commodities",
    brief: "Bulk shipping and individual unit tracking for Palm, Coconut, Sunflower oils, and extracts.",
    description: "Palm Oil, Coconut Oil, Corn / Sun flower and other Edible Oils, Oil Products and Extracts. Bulk/Tanktainers/Flexi tanks/Retail Consumer Packaging etc.",
    icon: "Droplets"
  },
  {
    id: "coal",
    title: "Coal Quality Control & Draft Surveys",
    category: "Energy",
    brief: "Unloading calibrations, draft surveys, safety audits, and analysis for regional power plants.",
    description: "Coal discharging vessel inspections, draft surveys, safety controls, quality analysis, storage facility inspections, approvals and unloading calibrations for power plants generating electricity.",
    icon: "Zap"
  },
  {
    id: "fertilizer_cement",
    title: "Fertilizer / Cement Region Supervisions",
    category: "Commodities",
    brief: "Discharge, shore-tank, silo calibration, and tallying services for global MNCs.",
    description: "STB handles inspection surveys for global fertilizer MNCs at times handling work in the entire region. Qualified STB surveyors are on approved list of fertilizer MNCs at both lord ports / discharge port attendance.\n\nFertilizer Bulk/ Silo handling, sampling, testing, discharge and shore tank calibration. Cement bagged, bulk including bagging operation in the Port with full attendance and supervision, tallying, draft surveys, storage facilities inspection etc.",
    icon: "HardHat"
  },
  {
    id: "scrap",
    title: "Metal, Plastic & Paper Scrap Surveys",
    category: "Commodities",
    brief: "Pre/post sorting certifications, size segregation, and customizable re-export auditing.",
    description: "Metal scrap, Plastic scarp, Paper scrap both import and export surveys and certification. Sizes, segregation machinery supervisions of scrap imported for recycling and / or cutting into customized sizes for re-export markets.",
    icon: "Trash2"
  },
  {
    id: "apparels",
    title: "Apparels / Textile Factory Audits",
    category: "Industrial",
    brief: "Quality control, fiber construction analysis, customs bond packing, and inventory measurement.",
    description: "Textiles, home textiles, made ups including factory supervisions, standardization, quality control, merchandising over view, quality assortment, packing, laboratory and technical facilities to meet fabric quality / cloth construction requirements, garment packing and garment on hangers, Factory Audit Inspection / Buyer Consolidation Inspections- Customs Bond / Inventory Control Inspections / Measurement Certifications, Packing Material Inventory Control.",
    icon: "Shirt"
  },
  {
    id: "bad_order_cargo",
    title: "Bad Order Cargo / Condition Surveys",
    category: "Insurance",
    brief: "24/7 round-the-clock discharge surveys supporting cargo claim assessors and insurers.",
    description: "STB has wharf inspection team providing round the clock inspections reviews for bad order cargo discharge experts for Imports and transshipment, MCC traffic. Comprehensive Reports with photographs supporting tally reports giving shipments, cargo interest, insurance by assessors, value added accurate services. STB is on the panel of leading supplying and insurance companies.",
    icon: "ShieldAlert"
  },
  {
    id: "reefer_containers",
    title: "Reefer Containers Active Monitoring",
    category: "Logistics",
    brief: "24/7 chart monitoring, plugging supervision, and temperature records at port terminals.",
    description: "PSI – Plugging - Chart Monitoring in Port premises on the basis 24/7 at port Terminal/ Off dock terminal – temperature control / monitoring including inspection @ loading point for packing proper storage, stuffing. Supervising of cloys movement in full reefer vessels.",
    icon: "ThermometerSnowflake"
  },
  {
    id: "bulk_container_vessels",
    title: "Bulk & Container Vessels Superintendence",
    category: "Marine",
    brief: "Break bulk terminal operations, statement of facts supervision, and stacking quality control.",
    description: "Handling Bulk, Break Bulk vessel inspection, supervision, break bulk to terminals, discharge reports, supervision of statement of facts, terminal reports, inspection of storage facilities, loading / stacking and tallying services.",
    icon: "Anchor"
  },
  {
    id: "sea_air",
    title: "Sea-Air Multi-Country Consolidation",
    category: "Logistics",
    brief: "Transshipment cargo protection and quantity validations within ports and Distri-parks.",
    description: "Sea-Air / Air-Sea, Multi Country Consolidation and transshipment cargo supervision in port, Distriparks with supervision to ensure quantity declared, quality loaded, damage control attendance specially permitted by the Sri Lanka Ports Authority to handle in Port and Distri-parks Terminals.",
    icon: "PlaneTakeoff"
  },
  {
    id: "hull_machinery",
    title: "Hull & Machinery Damage Underwriting",
    category: "Insurance",
    brief: "Deep maritime engineering surveys, damage verification, and asset evaluation.",
    description: "Handling, Discharging, Sampling laboratory analysis of Crude Oil, Petroleum Products, HSD Gas Oil Jet Fuel, Kerosene, Naptha Fuel Oil, Lube Oil, Base Oil, Pre-shipment tank calibration, ullage report and tank cleanliness certifications, We attend on behalf of all majors and independents. (Technical Hull and Machinery structural analysis, seaworthiness, and post-accident engine appraisals conducted by marine engineers.)",
    icon: "Wrench"
  },
  {
    id: "minerals",
    title: "Minerals and Metals Export Inspections",
    category: "Commodities",
    brief: "Pre-shipment bulk mineral sands, rutile, ilmenite sampling and laboratory certification.",
    description: "We are pre shipment inspectors, surveyors and attendees for exports of Bulk Mineral Sands, Rutile, Ilmenite and other minerals with full analytical laboratory services for certification of product quality and quantity. We handle Bulk and Containerized cargo.",
    icon: "Activity"
  },
  {
    id: "pharmaceuticals",
    title: "Pharmaceuticals Inspection Specialists",
    category: "Life Sciences",
    brief: "Pre/post load certification by qualified regional pharmacists on behalf of global pharma MNCs.",
    description: "STB specialized in the Pharmaceutical industry with Pre-shipment at load port, Post shipment inspection in Sri Lanka for product certification and verification for multinational and regional pharmaceutical companies and laboratories including globally acclaimed brand names. STB had qualified pharmacists on its panel to be able to render a value added and totally dedicated service.",
    icon: "Pill"
  },
  {
    id: "tanktainers",
    title: "Tanktainers & Gas Free Certification",
    category: "Safety",
    brief: "Supervision, residue detection, and SLPA accepted empty tank repositioning certifications.",
    description: "With the increase in liquid cargo movement Tanktainers / Flexitonln. STB covers this area of precision by offering a total solution for tanktainer handling / supervision certification for any residue in the tanktainers / flexitanks. Issuing of quality certificate is accepted by Sri Lankan Ports Authority and Carriers for Empty Tank Repositioning.",
    icon: "CheckCircle"
  },
  {
    id: "used_machinery",
    title: "Used Machinery Inspection & Appraisal",
    category: "Industrial",
    brief: "Regulatory directive compliance audits and global factory pre-purchase standard validation.",
    description: "Our services not only include appraisal, we can likewise control and make sure that your equipment complies with the required directives and standards in the country on re-installation. With the worldwide network of STB inspectors and laboratories, inspectors and tests for any foreign country before purchasing the equipment is made possible.",
    icon: "Box"
  },
  {
    id: "laboratory_services",
    title: "Laboratory & Analytical Services",
    category: "Laboratory",
    brief: "Physical, chemical, and microbiological testing of food, water, petroleum and minerals.",
    description: "STB is a premier choice testing of product certification of quality fit for home consumption certification. Indication specification of products analyzing the detailed quality / Specifications. Oil / petroleum certifications are major areas.",
    icon: "FlaskConical"
  },
  {
    id: "factory_supervisions",
    title: "Factory Production Supervisions",
    category: "Industrial",
    brief: "From raw materials procurement to labeling, sorting and quality routing.",
    description: "STB has a team of inspectors who specialize in factory production, supervision, labling in accordance to assortment from the initiated stage of gathering raw materials up to the stage of production.",
    icon: "Building"
  },
  {
    id: "factory_assessments",
    title: "Factory Performance Assessments",
    category: "Industrial",
    brief: "Detailed audits inspecting QMS, Good Manufacturing Practices, Process margins, and personnel.",
    description: "A factory assessment audits the production capacity and performance of a factory against proven quality principles. As such, the key criteria assessed are policies, procedures and records that would indicate the factory’s ability to deliver consistent quality management over time. Core areas:\n1. Quality Management System\n2. Good Manufacturing Practice (Factory Environment Standards)\n3. Product Control\n4. Process Control\n5. Personnel",
    icon: "ClipboardCheck"
  },
  {
    id: "factory_stock_qc",
    title: "Factory Stock Quality Control",
    category: "Industrial",
    brief: "Efficient computerized tracking, batch validation, and RFID storage optimization.",
    description: "Quality control is vital aspect of stock control – especially as it may affect the safety of the customers or the quality of the finished product. Efficient stock control should incorporate stock tracking and batch tracking. This means being able to trace a particular item backwards or forwards from source to finished product, and identifying the other items in the batch.\n\nGoods should be checked systematically for quality, faults identified and the affected batch weeded out. This would allow you to raise any problem with your supplier and at the same time demonstrate the safety and quality of your product. With a good computerized stock control system, this kind of tracking is relatively straightforward. Manual stock control methods can also use codes to systematize tracking. Radio Frequency Identification (RFID) can be used to store information about a product/component's manufacturing date, to ensure that it is sold or processed in time.",
    icon: "Cpu"
  }
];

export const BOARD_MEMBERS: Director[] = [
  {
    name: "CAPT. ANIRBAN BANERJEE",
    role: "Founder Director",
    phone: "+94 76 767 6331",
    email: "captain@stblanka.lk",
    imageSeed: "banerjee",
    bio: "Capt. Anirban Banerjee has visited 84 countries when he sailed the high seas and deep oceans for about 19 years on different types of merchant ships. In 2008, Captain decided to step ashore and joined a multi-national logistics company, where he slowly rose to the position of Senior Vice President and later joined a Global Shipping Giant as their Managing Director. In 2019, with all the wisdom gathered over the years, Captain decided to set sail his own boat."
  },
  {
    name: "M.S. OMAR",
    role: "CEO",
    phone: "+94 76 316 4522",
    email: "ceo@stblanka.lk",
    imageSeed: "omar",
    bio: "Over 30 years Industry Experience and exposure handling Marine, Cargo and Commodities. Over a decade as CEO of STB having handled top clients viz CMA-CGM, NOL, APL and all clients listed in our profile. Giving clients optimum professional service with high degree of precision and acceptance. He is serving Director General of Colombo Chamber of Commerce, Past Chairman of Professional Advisory Committee of National Chamber of Exports and Chairman Sri Lanka Russia Business Council of Ceylon Chamber of Commerce."
  },
  {
    name: "SUREN MUTHURAJAH",
    role: "CFO & Board Member",
    qualifications: "FCA(SL), MBA (Manipal)",
    phone: "+94 77 779 0245",
    email: "cfo@stblanka.lk",
    imageSeed: "suren",
    bio: "Mr. Suren has vast and intricate knowledge having worked with some of the very large Corporates as Senior Director and Group Financial Controller with overall responsibility for over 25 Companies under his purview. Suren ranks among the most eminent and prominent Chartered Accountants in the Corporate world in Sri Lanka. He is a member of the Institute of Chartered Accountants Sri Lanka."
  }
];

export const CLIENT_STATEMENTS: ClientStatement[] = [
  {
    statement: "We are very pleased with the independent, objective and transparent conduct.",
    source: "Premium Marine Insurer, Germany"
  },
  {
    statement: "We are pleased to see that with your company, the process is above the board and transparent.",
    source: "Global Grain Trader, Switzerland"
  },
  {
    statement: "We work amongst the best in the Insurance industry who are ranked among the top 50 worldwide.",
    source: "STB Representative Statement"
  }
];

export const INSURANCE_MEMBERSHIPS = [
  "Expert Panel of Continental Insurance.",
  "Expert Consultant Panel of HNB Assurance.",
  "Senior Management position at Ship-owners Claims Bureau which represented STB Italia in Sri Lanka handling Marine insurance claims.",
  "Director in the Group of Companies which represents Lloyds of London Insurance Agency in Sri Lanka.",
  "Chairman Professional Advisory Committee, National Chamber of Exporters.",
  "Advisor to Chairman Export Development Board."
];

// Content for Sitarahub Exports. Edit here: cards, pages and RFQ options update together.
export type Group = "consumer" | "industrial";
export type Industry = {
  id: number; slug: string; name: string; group: Group; icon: string; lead: boolean;
  card: string; title: string; lede: string; families: string[]; buyers: string[];
  specHint: string; services: [string, string][]; brief: [string, string][]; compliance: string;
};

export const SITE = {
  "name": "Sitarahub Exports",
  "domain": "https://sitarahubexports.com",
  "email": "contact@sitarahubexports.com",
  "contact_name": "Vikas Kamat",
  "phone": "+919820531096",
  "phone_display": "+91 98205 31096",
  "legal_entity": "Sitarahub Exports"
} as const;

export const DEFAULT_SERVICES: [string, string][] = [
  [
    "Supplier identification",
    "Shortlisting production partners matched to your specification, volume and compliance needs."
  ],
  [
    "Sampling & approvals",
    "Coordinating samples, revisions and sign-off before bulk production."
  ],
  [
    "Quotation & costing",
    "One consolidated quotation with clear Incoterms, lead times and payment terms."
  ],
  [
    "Production follow-up",
    "Milestone tracking and regular status updates through manufacture."
  ],
  [
    "Quality control",
    "Inspection planning against your approved sample and checklist."
  ],
  [
    "Export documentation",
    "Coordinating export paperwork and handover to your forwarder or nominated logistics."
  ]
];

export const GROUP_LABELS: Record<Group, string> = {
  "consumer": "Consumer goods",
  "industrial": "Industrial goods"
};

export const INDUSTRIES: Industry[] = [
  {
    "id": 1,
    "slug": "apparel-textiles",
    "name": "Apparel & textiles",
    "group": "consumer",
    "icon": "shirt",
    "lead": true,
    "card": "Shirts, T-shirts, denim, ethnicwear, uniforms, fabrics",
    "title": "Apparel sourcing and contract manufacturing in India",
    "lede": "Private-label garments, uniforms and fabrics made to your tech pack — with sampling, factory selection, production follow-up and pre-shipment QC handled by one accountable team.",
    "families": [
      "Shirts",
      "T-shirts & knitwear",
      "Trousers & denim",
      "Ethnicwear",
      "Uniforms & workwear",
      "Fabrics",
      "Home textiles"
    ],
    "buyers": [
      "Fashion brands",
      "Retailers",
      "Importers",
      "Corporate & institutional uniform buyers"
    ],
    "specHint": "e.g. Men's poplin shirt, 100% cotton 110 GSM, sizes S–XXL, 3 colours, woven label and polybag",
    "services": [
      [
        "Private label manufacturing",
        "Your designs, labels and packaging produced by vetted garment partners."
      ],
      [
        "Sampling & fit approvals",
        "Proto, fit and pre-production samples coordinated before bulk."
      ],
      [
        "Fabric & trims sourcing",
        "Mill and trim sourcing aligned to your composition and GSM targets."
      ],
      [
        "Inline & final QC",
        "Inspections at key production stages against your approved sample."
      ]
    ],
    "brief": [
      [
        "Tech pack or reference images",
        "Sketches, measurements and construction details"
      ],
      [
        "Fabric & composition",
        "Fibre content, GSM, weave or knit, colours"
      ],
      [
        "Size range & ratio",
        "Sizes required and quantity split per size"
      ],
      [
        "Quantity per style / colour",
        "Order volume and any repeat programme"
      ],
      [
        "Target price",
        "Per-piece target and preferred Incoterm"
      ],
      [
        "Delivery window",
        "Required in-store or ex-factory date"
      ]
    ],
    "compliance": ""
  },
  {
    "id": 2,
    "slug": "fashion-accessories",
    "name": "Fashion accessories",
    "group": "consumer",
    "icon": "bag",
    "lead": false,
    "card": "Bags, belts, footwear, imitation jewellery, scarves",
    "title": "Fashion accessories sourced and manufactured in India",
    "lede": "Leather and textile bags, belts, footwear, scarves and costume jewellery for retail ranges — from material development to packed, labelled cartons.",
    "families": [
      "Bags & small leather goods",
      "Belts",
      "Footwear",
      "Imitation jewellery",
      "Scarves & stoles"
    ],
    "buyers": [
      "Retail chains",
      "Wholesalers",
      "Fashion brands"
    ],
    "specHint": "e.g. Women's tote, PU leather, 2 colours, embossed logo, dust bag",
    "services": [],
    "brief": [
      [
        "Product type & reference",
        "Photos, sketches or a sample you can ship"
      ],
      [
        "Materials & finishes",
        "Leather, PU, textile, metal plating, hardware"
      ],
      [
        "Branding & packaging",
        "Logo application, swing tags, retail packaging"
      ],
      [
        "Quantity per design",
        "Volume per SKU and colourway"
      ],
      [
        "Target price & delivery",
        "Per-unit target and required date"
      ]
    ],
    "compliance": ""
  },
  {
    "id": 3,
    "slug": "furniture-interiors",
    "name": "Furniture & interiors",
    "group": "consumer",
    "icon": "armchair",
    "lead": false,
    "card": "Wood & metal furniture, office, hotel furnishings, mattresses",
    "title": "Furniture and interior products sourced from India",
    "lede": "Solid-wood, metal and upholstered furniture for retail, office and hospitality projects — coordinated from material selection and finish samples through export packing.",
    "families": [
      "Wooden furniture",
      "Metal furniture",
      "Office furniture",
      "Hotel & hospitality furnishings",
      "Mattresses"
    ],
    "buyers": [
      "Furniture chains",
      "Hospitality procurement",
      "Interior contractors",
      "Importers"
    ],
    "specHint": "e.g. 120 dining chairs, mango wood, walnut finish, upholstered seat, KD packing",
    "services": [],
    "brief": [
      [
        "Furniture type",
        "Category and reference images or drawings"
      ],
      [
        "Material & finish",
        "Timber species, metal, fabric, lacquer or polish"
      ],
      [
        "Dimensions",
        "Overall sizes and any tolerances"
      ],
      [
        "Units",
        "Quantity per item and whether this is a project or repeat range"
      ],
      [
        "Packing",
        "Knock-down / flat-pack or fully assembled"
      ],
      [
        "Destination & delivery",
        "Port or site and required date"
      ]
    ],
    "compliance": ""
  },
  {
    "id": 4,
    "slug": "home-lifestyle",
    "name": "Home & lifestyle",
    "group": "consumer",
    "icon": "lamp",
    "lead": false,
    "card": "Kitchenware, décor, candles, handicrafts, bamboo & wood",
    "title": "Home, kitchen and handcrafted lifestyle products from India",
    "lede": "Kitchenware, utensils, décor, candles and artisan handicrafts in bamboo, wood and metal — sourced for consistent quality across seasonal and core ranges.",
    "families": [
      "Kitchenware & utensils",
      "Home décor",
      "Candles",
      "Handicrafts",
      "Bamboo & wooden goods"
    ],
    "buyers": [
      "Homeware retailers",
      "Distributors",
      "Gift & concept stores"
    ],
    "specHint": "e.g. Set of 3 stainless steel serving bowls, hammered finish, gift box",
    "services": [],
    "brief": [
      [
        "Product & reference",
        "Photos, drawings or existing SKU details"
      ],
      [
        "Material",
        "Stainless steel, brass, wood, bamboo, ceramic, wax"
      ],
      [
        "Finish & colour",
        "Coatings, polish, colourways"
      ],
      [
        "Packaging",
        "Retail box, gift pack or bulk"
      ],
      [
        "Quantity & delivery",
        "Volume per SKU and required date"
      ]
    ],
    "compliance": "Food-contact items are reviewed against destination-market material requirements before quotation."
  },
  {
    "id": 5,
    "slug": "agriculture-food",
    "name": "Agriculture & food",
    "group": "consumer",
    "icon": "wheat",
    "lead": false,
    "card": "Spices, rice, pulses, tea, processed foods",
    "title": "Agricultural and food products sourced from India",
    "lede": "Spices, rice, pulses, tea and processed foods sourced for importers and distributors — subject to food-safety, labelling and destination import requirements.",
    "families": [
      "Spices",
      "Rice",
      "Pulses",
      "Tea",
      "Processed foods"
    ],
    "buyers": [
      "Food importers",
      "Distributors",
      "Private-label food brands"
    ],
    "specHint": "e.g. 1121 basmati rice, sella, 25 kg PP bags, 2 x 20' containers per month",
    "services": [],
    "brief": [
      [
        "Product & grade",
        "Variety, grade and specification sheet if available"
      ],
      [
        "Quantity",
        "Metric tonnes or containers, and frequency"
      ],
      [
        "Packing",
        "Bulk bags, retail packs, private label"
      ],
      [
        "Certificates required",
        "e.g. phytosanitary, lab analysis, organic"
      ],
      [
        "Destination & Incoterm",
        "Port of discharge and preferred terms"
      ]
    ],
    "compliance": "Food products are subject to food-safety compliance, labelling and destination import rules. Feasibility is confirmed only after that review."
  },
  {
    "id": 6,
    "slug": "packaging-paper",
    "name": "Packaging & paper",
    "group": "consumer",
    "icon": "package",
    "lead": false,
    "card": "Cartons, paper bags, flexible packaging, labels",
    "title": "Packaging and paper products manufactured in India",
    "lede": "Corrugated cartons, paper bags, flexible packaging, labels and industrial packaging — printed and converted to your dielines and brand standards.",
    "families": [
      "Corrugated cartons",
      "Paper bags",
      "Flexible packaging",
      "Labels",
      "Industrial packaging"
    ],
    "buyers": [
      "Manufacturers",
      "Retail brands",
      "E-commerce sellers"
    ],
    "specHint": "e.g. Kraft paper carry bags, 3 sizes, 2-colour print, twisted handles, 50,000 pcs",
    "services": [],
    "brief": [
      [
        "Packaging type",
        "Format and intended product"
      ],
      [
        "Dimensions & dieline",
        "Artwork files or measurements"
      ],
      [
        "Material & print",
        "Board grade, GSM, film, number of colours"
      ],
      [
        "Quantity",
        "Per size / design and repeat frequency"
      ],
      [
        "Delivery",
        "Destination and required date"
      ]
    ],
    "compliance": ""
  },
  {
    "id": 7,
    "slug": "sports-toys",
    "name": "Sports & toys",
    "group": "consumer",
    "icon": "trophy",
    "lead": false,
    "card": "Sportswear, sporting goods, toys, educational products",
    "title": "Sports goods, toys and educational products from India",
    "lede": "Sportswear, sporting equipment, toys and learning products for specialist retailers and distributors — every toy enquiry includes a product-safety review.",
    "families": [
      "Sportswear",
      "Sporting goods",
      "Toys",
      "Educational products"
    ],
    "buyers": [
      "Distributors",
      "Specialist retailers",
      "Schools & institutions"
    ],
    "specHint": "e.g. Leather cricket balls, 156 g, club grade, 2,000 units",
    "services": [],
    "brief": [
      [
        "Product & age group",
        "Category, intended user and reference"
      ],
      [
        "Materials",
        "Fabric, wood, plastic, rubber, leather"
      ],
      [
        "Safety standard",
        "Standards required in your market"
      ],
      [
        "Quantity & packaging",
        "Volume per SKU and retail packaging"
      ],
      [
        "Delivery",
        "Destination and required date"
      ]
    ],
    "compliance": "Toys and children's products require a safety review against destination-market standards before quotation."
  },
  {
    "id": 8,
    "slug": "beauty-personal-care",
    "name": "Beauty & personal care",
    "group": "consumer",
    "icon": "droplet",
    "lead": false,
    "card": "Cosmetics, soaps, grooming accessories",
    "title": "Beauty and personal care products sourced in India",
    "lede": "Soaps, cosmetics and grooming accessories for distributors and private-label brands — formulations and labelling are reviewed against your market's regulations.",
    "families": [
      "Soaps",
      "Cosmetics",
      "Hair & body care",
      "Grooming accessories"
    ],
    "buyers": [
      "Beauty distributors",
      "Private-label brands",
      "Hospitality amenities buyers"
    ],
    "specHint": "e.g. Hotel amenity soap, 25 g, cold-process, unscented, pleated wrap",
    "services": [],
    "brief": [
      [
        "Product type",
        "Category and reference product"
      ],
      [
        "Formulation needs",
        "Ingredients to include or exclude, claims"
      ],
      [
        "Packaging & label",
        "Container, size, artwork, language"
      ],
      [
        "Quantity",
        "Units per SKU"
      ],
      [
        "Regulatory market",
        "Where the product will be sold"
      ]
    ],
    "compliance": "Cosmetics and personal care products require regulatory review (ingredients, labelling, registration) for the destination market."
  },
  {
    "id": 9,
    "slug": "hardware-building",
    "name": "Hardware & building materials",
    "group": "industrial",
    "icon": "wrench",
    "lead": false,
    "card": "Fasteners, hand tools, fittings, tiles, sanitaryware, pipes",
    "title": "Hardware and building materials sourced from India",
    "lede": "Fasteners, hand tools, fittings, tiles, sanitaryware and pipes for distributors and contractors — matched to the standards, grades and finishes your market specifies.",
    "families": [
      "Fasteners",
      "Hand tools",
      "Fittings",
      "Tiles",
      "Sanitaryware",
      "Pipes"
    ],
    "buyers": [
      "Construction distributors",
      "Contractors",
      "Hardware wholesalers"
    ],
    "specHint": "e.g. DIN 933 hex bolts, grade 8.8, zinc plated, M8–M16, 20 tonnes",
    "services": [],
    "brief": [
      [
        "Product type",
        "Item description, drawings or catalogue reference"
      ],
      [
        "Standards",
        "e.g. DIN, ISO, ASTM or BS requirements"
      ],
      [
        "Dimensions & grade",
        "Sizes, material grade, tolerances"
      ],
      [
        "Finish / coating",
        "Zinc, galvanised, powder-coat, glaze"
      ],
      [
        "Quantity",
        "Per size and packing configuration"
      ],
      [
        "Destination",
        "Port or warehouse and required date"
      ]
    ],
    "compliance": ""
  },
  {
    "id": 10,
    "slug": "engineering-components",
    "name": "Engineering & components",
    "group": "industrial",
    "icon": "cog",
    "lead": false,
    "card": "Castings, forgings, machined parts, sheet metal, fabrication",
    "title": "Engineering components manufactured to drawing in India",
    "lede": "Castings, forgings, precision-machined parts, sheet metal and fabrication built to your drawings — with material certificates and inspection reports coordinated for each lot.",
    "families": [
      "Castings",
      "Forgings",
      "Machined parts",
      "Sheet metal",
      "Fabrication"
    ],
    "buyers": [
      "OEM procurement",
      "Industrial buyers",
      "Tier suppliers"
    ],
    "specHint": "e.g. SG iron pump housing, EN-GJS-500-7, machined, 1,200 pcs/year",
    "services": [],
    "brief": [
      [
        "Drawings",
        "2D/3D drawings with tolerances"
      ],
      [
        "Material & grade",
        "Alloy, heat treatment, surface finish"
      ],
      [
        "Annual volume & batch size",
        "Forecast and first-order quantity"
      ],
      [
        "Inspection requirements",
        "Material certs, dimensional reports, PPAP if applicable"
      ],
      [
        "Delivery",
        "Destination and schedule"
      ]
    ],
    "compliance": ""
  },
  {
    "id": 11,
    "slug": "electronics-electrical",
    "name": "Electronics & electrical",
    "group": "industrial",
    "icon": "plug",
    "lead": false,
    "card": "Lighting, cables, switches, panels, consumer electronics",
    "title": "Electrical and electronic products sourced from India",
    "lede": "Lighting, cables, switchgear, electrical panels and consumer electronics for importers and OEMs — specified against the certifications your destination market requires.",
    "families": [
      "Lighting",
      "Cables & wires",
      "Switches & accessories",
      "Electrical panels",
      "Consumer electronics"
    ],
    "buyers": [
      "Importers",
      "OEMs",
      "Electrical distributors"
    ],
    "specHint": "e.g. LED panel light 600x600, 36 W, 4000 K, 230 V, 3,000 units",
    "services": [],
    "brief": [
      [
        "Product & specification",
        "Ratings, datasheets, reference models"
      ],
      [
        "Certifications",
        "Marks required in your market"
      ],
      [
        "Voltage & plug type",
        "Destination electrical standard"
      ],
      [
        "Branding & packaging",
        "OEM or private label requirements"
      ],
      [
        "Quantity & delivery",
        "Volume and required date"
      ]
    ],
    "compliance": "Electrical products are checked against destination-market certification and safety requirements before quotation."
  },
  {
    "id": 12,
    "slug": "machinery-automation",
    "name": "Machinery & automation",
    "group": "industrial",
    "icon": "factory",
    "lead": false,
    "card": "Packaging machinery, pumps, motors, production equipment",
    "title": "Industrial machinery and equipment sourced from India",
    "lede": "Packaging machines, pumps, motors and production equipment for factories and engineering buyers — with specification review, factory acceptance testing and documentation coordinated.",
    "families": [
      "Packaging machinery",
      "Pumps",
      "Motors",
      "Production equipment"
    ],
    "buyers": [
      "Factories",
      "Engineering procurement",
      "Equipment distributors"
    ],
    "specHint": "e.g. Automatic pouch filling machine, 40 packs/min, 100–500 g, 415 V 3-phase",
    "services": [],
    "brief": [
      [
        "Application",
        "What the equipment must do, throughput"
      ],
      [
        "Technical specification",
        "Capacity, power, materials of construction"
      ],
      [
        "Electrical supply",
        "Voltage, phase, frequency"
      ],
      [
        "Documentation & testing",
        "Manuals, FAT, spares list"
      ],
      [
        "Installation & delivery",
        "Site location and commissioning needs"
      ]
    ],
    "compliance": ""
  },
  {
    "id": 13,
    "slug": "refrigeration-cold-chain",
    "name": "Refrigeration & cold chain",
    "group": "industrial",
    "icon": "snowflake",
    "lead": false,
    "card": "Cold room panels, refrigeration units, insulated doors",
    "title": "Refrigeration and cold-chain equipment from India",
    "lede": "Cold room panels, refrigeration units, insulated doors and temperature monitoring for storage operators and food-logistics projects — specified to your temperature range and capacity.",
    "families": [
      "Cold room panels",
      "Refrigeration units",
      "Insulated doors",
      "Temperature monitoring"
    ],
    "buyers": [
      "Cold storage operators",
      "Food logistics companies",
      "Project contractors"
    ],
    "specHint": "e.g. Cold room 10 x 6 x 4 m, −20 °C, 100 mm PUF panels, sliding door",
    "services": [],
    "brief": [
      [
        "Equipment type",
        "Panels, condensing units, doors, monitoring"
      ],
      [
        "Temperature range",
        "e.g. chiller +2 °C or freezer −25 °C"
      ],
      [
        "Capacity",
        "Room dimensions, volume or pallet positions"
      ],
      [
        "Power supply",
        "Voltage, phase, frequency on site"
      ],
      [
        "Destination",
        "Project location and required date"
      ]
    ],
    "compliance": ""
  },
  {
    "id": 14,
    "slug": "automotive-mobility",
    "name": "Automotive & mobility",
    "group": "industrial",
    "icon": "car",
    "lead": false,
    "card": "Non-restricted spare parts, rubber components, accessories",
    "title": "Automotive spare parts and accessories from India",
    "lede": "Non-restricted aftermarket spare parts, rubber components and vehicle accessories for distributors and OEMs — matched by part number, drawing or sample.",
    "families": [
      "Aftermarket spare parts",
      "Rubber components",
      "Vehicle accessories"
    ],
    "buyers": [
      "Aftermarket distributors",
      "OEMs",
      "Fleet operators"
    ],
    "specHint": "e.g. EPDM door seals for listed models, 40 part numbers, 500 pcs each",
    "services": [],
    "brief": [
      [
        "Part numbers or drawings",
        "OEM references, drawings or samples"
      ],
      [
        "Vehicle application",
        "Make, model, year"
      ],
      [
        "Material & standard",
        "Compound, grade, test requirements"
      ],
      [
        "Quantity",
        "Per part number and annual forecast"
      ],
      [
        "Destination",
        "Market and required date"
      ]
    ],
    "compliance": "Only non-restricted parts are in scope. Safety-critical items may require additional certification review."
  },
  {
    "id": 15,
    "slug": "chemicals-materials",
    "name": "Chemicals & materials",
    "group": "industrial",
    "icon": "flask",
    "lead": false,
    "card": "Eligible industrial materials, polymers, coatings",
    "title": "Industrial materials, polymers and coatings from India",
    "lede": "Eligible industrial materials, polymers and coatings for procurement teams — every enquiry passes a safety, classification and trade-eligibility review before quotation.",
    "families": [
      "Industrial materials",
      "Polymers",
      "Coatings"
    ],
    "buyers": [
      "Industrial procurement",
      "Manufacturers",
      "Distributors"
    ],
    "specHint": "e.g. Polypropylene homopolymer, injection grade, 25 kg bags, 2 containers",
    "services": [],
    "brief": [
      [
        "Product & grade",
        "Name, CAS number if known, technical data sheet"
      ],
      [
        "Specification",
        "Purity, properties, packing"
      ],
      [
        "Safety documents",
        "SDS and transport classification needs"
      ],
      [
        "Quantity",
        "Per shipment and annual volume"
      ],
      [
        "Destination",
        "Country, port and Incoterm"
      ]
    ],
    "compliance": "Chemicals and materials are subject to safety, classification and export-control review. Some substances cannot be offered."
  },
  {
    "id": 16,
    "slug": "healthcare-institutional",
    "name": "Healthcare & institutional",
    "group": "industrial",
    "icon": "cross",
    "lead": false,
    "card": "Eligible medical consumables, hospital furniture, lab supplies",
    "title": "Healthcare and institutional supplies sourced from India",
    "lede": "Eligible medical consumables, hospital furniture and laboratory supplies for institutional distributors — subject to regulatory review for each destination market.",
    "families": [
      "Medical consumables",
      "Hospital furniture",
      "Laboratory supplies"
    ],
    "buyers": [
      "Institutional distributors",
      "Hospital procurement",
      "Laboratories"
    ],
    "specHint": "e.g. Manual 2-function hospital bed, epoxy-coated, with side rails, 60 units",
    "services": [],
    "brief": [
      [
        "Product & specification",
        "Item description, standards, datasheets"
      ],
      [
        "Regulatory status needed",
        "Registrations or marks required in your market"
      ],
      [
        "Packaging & sterility",
        "Pack size, sterile or non-sterile"
      ],
      [
        "Quantity",
        "Per SKU and contract duration"
      ],
      [
        "Destination",
        "Country and required date"
      ]
    ],
    "compliance": "Healthcare products require compliance review. Only eligible items are considered; regulated devices may need market registrations."
  }
];

export const COUNTRIES: string[] = [
  "Australia",
  "Austria",
  "Bahrain",
  "Bangladesh",
  "Belgium",
  "Brazil",
  "Canada",
  "Chile",
  "China",
  "Czech Republic",
  "Denmark",
  "Egypt",
  "Finland",
  "France",
  "Germany",
  "Ghana",
  "Greece",
  "Hong Kong",
  "Hungary",
  "Indonesia",
  "Ireland",
  "Israel",
  "Italy",
  "Japan",
  "Jordan",
  "Kenya",
  "Kuwait",
  "Malaysia",
  "Mauritius",
  "Mexico",
  "Morocco",
  "Nepal",
  "Netherlands",
  "New Zealand",
  "Nigeria",
  "Norway",
  "Oman",
  "Philippines",
  "Poland",
  "Portugal",
  "Qatar",
  "Romania",
  "Saudi Arabia",
  "Singapore",
  "South Africa",
  "South Korea",
  "Spain",
  "Sri Lanka",
  "Sweden",
  "Switzerland",
  "Tanzania",
  "Thailand",
  "Turkey",
  "Uganda",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Vietnam"
];

export const getIndustry = (slug: string) => INDUSTRIES.find((i) => i.slug === slug);

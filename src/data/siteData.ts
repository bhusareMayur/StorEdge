// ============================================================
// REAL CONTACT DETAILS — use verbatim, do not edit as dummy data
// ============================================================
export const CONTACT = {
  company: 'StorEdge Solutions',
  tagline: 'Your Trusted Partner for Smart & Secure Warehousing',
  person: 'Mr. Abhijit Chintamani',
  personRole: 'Sales & Marketing Head',
  phoneDisplay: '+91 86003 95937',
  phoneLink: 'tel:+918600395937',
  whatsapp: 'https://wa.me/918600395937',
  email: 'abhijit.chintamani@storedge.org.in',
  locations: [
    {
      id: 'ahilyanagar',
      name: 'Head Office',
      address:
        'A/75, Near Noble Hospital, Nagar-Manmad Road, Savedi, Ahilyanagar - 414003',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent(
          'A/75, Near Noble Hospital, Nagar-Manmad Road, Savedi, Ahilyanagar - 414003'
        ),
    },
    {
      id: 'wagholi',
      name: 'Branch Office',
      address:
        'Office No-3, Opp. Marvel Fria Society, Near Dmart, Wagholi, Pune - 412207',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent(
          'Office No-3, Opp. Marvel Fria Society, Near Dmart, Wagholi, Pune - 412207'
        ),
    },
  ],
} as const;

// ============================================================
// DUMMY DATA — replace everything below with real business data
// ============================================================

export const NAV_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'Models', to: '/models' },
  { label: 'Estimator', to: '/estimator' },
  { label: 'Locations', to: '/locations' },
  { label: 'Our Team', to: '/team' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

export const HERO_STATS = [
  { label: 'Pallets', value: '6500+' },
  { label: 'Inventory accuracy', value: '99.5%' },
  { label: 'On-time dispatch', value: '98%' },
  { label: 'Active Clients', value: '16+' },
];

export const QUOTE_CITIES = [
  'Ahilyanagar',
  'Pune (Wagholi)',
  'Chakan',
  'Chh. Sambhaji Nagar',
  'Mumbai',
  'Panvel',
  'Taloja-Panvel',
  'Other',
] as const;

export const QUICK_QUOTE = {
  cities: QUOTE_CITIES,
  durations: [
    '6 months',
    '12 months',
    '24 months',
    '36 months',
    '60 months',
  ],
} as const;

// DUMMY — replace avatar photos and placeholder Post titles with real team details
export interface TeamMember {
  id: string;
  name: string;
  post: string;
  photo: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'dattatray-harale',
    name: 'Mr. Dattatray Harale',
    post: 'Founder & Managing Director',
    photo: '/team/dattatray-harale.svg',
  },
  {
    id: 'abhijit-chintamani',
    name: 'Mr. Abhijit Chintamani',
    post: 'Sales & Marketing Head',
    photo: '/team/abhijit-chintamani.svg',
  },
  {
    id: 'tushar-lahane',
    name: 'Mr. Tushar Lahare',
    post: 'Operation Head',
    photo: '/team/tushar-lahane.svg',
  },
  {
    id: 'rohit-akolkar',
    name: 'Mr. Rohit Akolkar',
    post: 'Logistics & Client Relations Lead',
    photo: '/team/rohit-akolkar.svg',
  },
];

// Editable warehouse locations displayed on /locations
export interface WarehouseLocation {
  id: string;
  name: string;
  midcOrVillage: string;
  workingDays: string;
}

export const WAREHOUSE_LOCATIONS: WarehouseLocation[] = [
  {
    id: 'csn-wh1',
    name: 'Chh. Sambhaji Nagar — Warehouse 1',
    midcOrVillage: 'Shendra MIDC, Chh. Sambhaji Nagar',
    workingDays: 'Monday – Saturday',
  },
  {
    id: 'csn-wh2',
    name: 'Chh. Sambhaji Nagar — Warehouse 2',
    midcOrVillage: 'Bidkin MIDC, Chh. Sambhaji Nagar',
    workingDays: 'Monday – Saturday',
  },
  {
    id: 'ahilyanagar-wh1',
    name: 'Ahilyanagar — Warehouse 1',
    // TODO: replace with exact client MIDC name
    midcOrVillage: 'Ahilyanagar MIDC, Ahilyanagar',
    workingDays: 'Monday – Saturday',
  },
  {
    id: 'ahilyanagar-wh2',
    name: 'Ahilyanagar — Warehouse 2',
    // TODO: replace with exact client MIDC name
    midcOrVillage: 'Ahilyanagar MIDC, Ahilyanagar',
    workingDays: 'Monday – Saturday',
  },
  {
    id: 'chakan-wh1',
    name: 'Chakan — Warehouse 1',
    // TODO: replace with exact client MIDC name
    midcOrVillage: 'Chakan MIDC, Chakan',
    workingDays: 'Monday – Saturday',
  },
];

export const PILLARS = [
  { title: 'Warehousing Services', icon: 'warehouse' },
  { title: 'Safe & Secure Storage', icon: 'shield' },
  { title: 'Efficient Inventory Management', icon: 'boxes' },
  { title: 'Reliable Logistics Support', icon: 'truck' },
] as const;

export const SERVICES = [
  {
    id: 'b2b-warehousing',
    title: 'B2B Warehousing',
    icon: 'warehouse',
    description:
      'Flexible pallet and floor space for manufacturers, traders and distributors with dedicated racking and stacking plans.',
  },
  {
    id: 'safe-storage',
    title: 'Safe & Secure Storage',
    icon: 'shield',
    description:
      'CCTV-monitored, pest-controlled and access-restricted storage for sensitive and high-value consignments.',
  },
  {
    id: 'inventory-management',
    title: 'Inventory Management',
    icon: 'boxes',
    description:
      'SKU-level tracking with FIFO discipline, cycle counts and live stock visibility through our WMS.',
  },
  {
    id: 'pick-pack-dispatch',
    title: 'Pick, Pack & Dispatch',
    icon: 'packageCheck',
    description:
      'Order-wise picking, quality checks, packing and scheduled dispatch to keep your supply chain moving.',
  },
  {
    id: 'value-added-services',
    title: 'Value-Added Services',
    icon: 'tags',
    description:
      'Labeling, kitting, bundling and repacking performed by trained in-house teams before dispatch.',
  },
  {
    id: 'logistics-distribution',
    title: 'Logistics & Distribution',
    icon: 'truck',
    description:
      'Last-mile and inter-city distribution coordination with verified transport partners across Maharashtra.',
  },
] as const;

// DUMMY DATA — replace descriptions, highlights and comparison matrix with real warehouse specifications
export interface StorageModel {
  id: string;
  name: string;
  icon: 'pill' | 'thermometer' | 'snowflake' | 'warehouse' | 'flask' | 'container';
  description: string;
  highlights: readonly string[];
}

export const STORAGE_MODELS: StorageModel[] = [
  {
    id: 'pharma-gmp',
    name: 'Pharmaceutical GMP Warehouse',
    icon: 'pill',
    description:
      'We develop pharmaceutical GMP warehouses tailored to client requirements, following GMP measures along with BTS mode.',
    highlights: [
      'GMP-aligned zoning & sanitation protocols',
      'Batch, lot and expiry-level WMS tracking',
      'Controlled access & pest monitoring',
    ],
  },
  {
    id: 'temp-control',
    name: 'Temperature Control Warehouse',
    icon: 'thermometer',
    description:
      "Designed to fulfill temperature requirements for specific types of material according to the company's temperature monitoring system.",
    highlights: [
      'Continuous temperature & humidity logging',
      'Insulated dock bays & backup power',
      'FIFO / FEFO inventory discipline',
    ],
  },
  {
    id: 'cold-storage',
    name: 'Cold Storage Warehouse',
    icon: 'snowflake',
    description:
      'Cold storage built for different temperature ranges, including 2°C to 8°C, -20°C, and -40°C.',
    highlights: [
      'Dedicated chilled & sub-zero chambers',
      '24x7 thermal alerts & DG power backup',
      'Rapid staging for cold-chain dispatch',
    ],
  },
  {
    id: 'ambient-regular',
    name: 'Ambient & Regular Warehouse',
    icon: 'warehouse',
    description: 'For all types of businesses and storage purposes.',
    highlights: [
      'Selective pallet racking & floor bays',
      'Dock levelers & MHE handling support',
      '24x7 CCTV surveillance & fire readiness',
    ],
  },
  {
    id: 'acid-storage',
    name: 'Acid Storage Warehouse',
    icon: 'flask',
    description:
      'Designed for maximum safety when storing high-concentration acids and liquid chemicals (flammable and non-flammable) with temperature control.',
    highlights: [
      'Acid-resistant flooring & spill bunding',
      'Ventilated bays & hazmat segregation',
      'Safety showers, PPE & emergency SOPs',
    ],
  },
  {
    id: 'open-yard',
    name: 'Open Yard',
    icon: 'container',
    description: 'Providing open yard space for your business requirements.',
    highlights: [
      'Wide turning radius for heavy trailers',
      'Fenced perimeter with 24x7 security',
      'Weighbridge & crane/forklift access',
    ],
  },
];

// DUMMY DATA — comparison rows aligned with the 6 warehouse categories above
export const MODEL_COMPARISON: { feature: string; values: readonly string[] }[] = [
  {
    feature: 'Best suited for',
    values: [
      'Pharma & healthcare',
      'Temp-sensitive goods',
      'Chilled & frozen cargo',
      'FMCG & general cargo',
      'Acids & corrosives',
      'Heavy & bulk material',
    ],
  },
  {
    feature: 'Environment',
    values: [
      'GMP clean zones',
      'Controlled temp & RH',
      'Chilled / sub-zero',
      'Dry ambient',
      'Ventilated hazmat bay',
      'Open-air secured yard',
    ],
  },
  {
    feature: 'Safety & compliance',
    values: [
      'GMP hygiene & access SOPs',
      'Thermal logging & backup',
      '24x7 alarms & DG backup',
      'CCTV, fire & pest control',
      'Spill bunds & PPE zones',
      'Perimeter security & CCTV',
    ],
  },
  {
    feature: 'Inventory discipline',
    values: [
      'Batch & expiry WMS',
      'FEFO / FIFO WMS',
      'Shelf-life & FIFO WMS',
      'SKU & pallet WMS',
      'Hazmat-tagged batch logs',
      'Lot & bay allocation',
    ],
  },
];

export const ESTIMATOR = {
  cities: QUOTE_CITIES,
  storageTypes: [
    { value: 'dry', label: 'Dry / Ambient Storage' },
    { value: 'cold', label: 'Cold Storage' },
    { value: 'open', label: 'Open Yard' },
  ] as const,
  // sq. ft. needed per pallet (dummy planning norm)
  sqftPerPallet: 16,
};

export const STEPS = [
  {
    title: 'Share Requirements',
    description:
      'Tell us your product profile, volumes, storage duration and target location.',
    icon: 'clipboardList',
  },
  {
    title: 'Custom Plan & Quote',
    description:
      'We propose a space, staffing and pricing plan tailored to your operations.',
    icon: 'fileText',
  },
  {
    title: 'Smooth Onboarding',
    description:
      'Goods in, SKU cataloguing, racking and WMS setup within days, not weeks.',
    icon: 'rocket',
  },
  {
    title: 'Store & Dispatch',
    description:
      'Live inventory visibility with disciplined, on-time inbound and outbound flows.',
    icon: 'packageCheck',
  },
] as const;

export const SAFETY_BLOCKS = [
  {
    title: 'Surveillance & Access Control',
    icon: 'cctv',
    items: [
      '24x7 CCTV coverage across docks, aisles and gates',
      'Biometric / RFID access for staff entry',
      'Security guards on round-the-clock shifts',
    ],
  },
  {
    title: 'Fire, Pest & Power Readiness',
    icon: 'flame',
    items: [
      'Fire extinguishers, hydrants and smoke detectors',
      'Scheduled pest control and fumigation',
      'Diesel generator power backup',
    ],
  },
  {
    title: 'Handling Infrastructure',
    icon: 'forklift',
    items: [
      'Multiple dock bays with levelers for quick turnaround',
      'Hydraulic stacks, pallet trucks and racking systems',
      'Weighbridge and inspection area on site',
    ],
  },
] as const;

export const INDUSTRIES = [
  'Pharmaceutical & Biotech',
  'FMCG & Packaged Foods',
  'Agriculture & Seeds',
  'Auto Components',
  'Chemicals & Paints',
  'Retail & E-commerce',
  'Electronics & Appliances',
  'Wellness',
  'Building Materials',
] as const;

export const TESTIMONIALS = [
  {
    // PLACEHOLDER TESTIMONIAL — for demonstration only
    text: 'StorEdge took over our entire Pune distribution in three weeks. Stock accuracy has been exceptional since day one.',
    name: 'Operations Head',
    company: 'FMCG Distributor (Placeholder)',
  },
  {
    // PLACEHOLDER TESTIMONIAL — for demonstration only
    text: 'Flexible pallet allocation cut our fixed costs significantly during the off-season. Transparent billing and great support.',
    name: 'Founder',
    company: 'Agri-Inputs Brand (Placeholder)',
  },
  {
    // PLACEHOLDER TESTIMONIAL — for demonstration only
    text: 'Live WMS access means we always know what is in stock. Dispatches leave on schedule, every time.',
    name: 'Supply Chain Manager',
    company: 'Auto Components Maker (Placeholder)',
  },
] as const;

export const FAQS: Record<string, { q: string; a: string }[]> = {
  General: [
    {
      q: 'Where are your facilities located?',
      a: 'We operate multiple warehouse locations across Chh. Sambhaji Nagar, Ahilyanagar and Chakan, with our Head Office in Ahilyanagar and Branch Office in Wagholi, Pune.',
    },
    {
      q: 'Do you work with small and seasonal businesses?',
      a: 'Yes. We offer flexible space plans starting from a few pallets, letting you scale up during peak season without heavy commitments.',
    },
    {
      q: 'Which industries do you serve?',
      a: 'We serve Pharmaceutical with GMP norms, FMCG, agriculture and seeds, auto components, chemicals, retail and e-commerce, electronics and building materials, among others.',
    },
  ],
  'Storage & Safety': [
    {
      q: 'How is my goods kept safe?',
      a: 'Facilities run 24×7 with CCTV surveillance, controlled access, fire safety equipment, sprinklers, smoke detectors, an alarm system, scheduled pest control, and power backup to keep monitoring active at all times.',
    },
    {
      q: 'Can you handle FIFO / batch-wise stock?',
      a: 'Absolutely. Our WMS tracks batch and expiry data, and dispatch follows FIFO discipline as a standard operating rule.',
    },
    {
      q: 'Is cold storage available?',
      a: 'Temperature-controlled storage is available on request at selected locations. Share your product profile and we will advise suitability.',
    },
  ],
  Pricing: [
    {
      q: 'How is pricing calculated?',
      a: 'Pricing depends on warehouse category, volume, duration and services such as pick-pack or kitting.',
    },
    {
      q: 'What is the minimum contract period?',
      a: 'Short-term plans can start from a single month, while longer contracts across ambient, cold, temperature-controlled or GMP facilities are quoted with tailored terms.',
    },
    {
      q: 'Are there hidden charges?',
      a: 'No. Quotes list storage, handling and any value-added services separately so you always know what you are paying for.',
    },
  ],
};

export const BUSINESS_HOURS = [
  { day: 'Monday – Saturday', hours: '9:00 AM – 7:00 PM' },
  { day: 'Sunday', hours: 'By appointment' },
] as const;

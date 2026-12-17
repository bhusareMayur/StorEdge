// ============================================================
// REAL CONTACT DETAILS — use verbatim, do not edit as dummy data
// ============================================================
export const CONTACT = {
  company: 'StorEdge Solutions',
  tagline: 'Your Trusted Partner for Smart & Secure Warehousing',
  person: 'Abhijit Chintamani',
  phoneDisplay: '+91 86003 95937',
  phoneLink: 'tel:+918600395937',
  whatsapp: 'https://wa.me/918600395937',
  email: 'abhijit.chintamani@storedge.org.in',
  locations: [
    {
      id: 'ahilyanagar',
      name: 'Ahilyanagar Facility',
      address:
        'A/75, Premdan Chowk, Nagar-Manmad road, Ahilyanagar- 414003',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent(
          'A/75, Premdan Chowk, Nagar-Manmad road, Ahilyanagar- 414003'
        ),
    },
    {
      id: 'wagholi',
      name: 'Wagholi (Pune) Facility',
      address:
        'Shop No. 3, Shivarkar wasti, Opp. Marvel Fria Society, Wagholi, Pune-412207',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent(
          'Shop No. 3, Shivarkar wasti, Opp. Marvel Fria Society, Wagholi, Pune-412207'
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
  { label: 'Technology', to: '/technology' },
  { label: 'Locations', to: '/locations' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

export const HERO_STATS = [
  { label: 'Pallet capacity', value: '12,000+' },
  { label: 'Inventory accuracy', value: '99.5%' },
  { label: 'On-time dispatch', value: '98%' },
  { label: 'Active clients', value: '40+' },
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

export const STORAGE_MODELS = [
  {
    name: 'Shared Storage',
    icon: 'blocks',
    description:
      'Pay only for the space you use inside a professionally managed facility. Ideal for growing businesses with seasonal volumes.',
    features: [
      'Pay-per-pallet / per-sq.-ft. billing',
      'Flexible scale-up and scale-down',
      'Shared manpower and handling equipment',
      'Monthly stock reports',
    ],
    highlighted: false,
  },
  {
    name: 'Managed Fulfillment',
    icon: 'settings',
    description:
      'End-to-end operations handled by our team — storage, inventory, order processing and dispatch, fully managed.',
    features: [
      'Dedicated operations manager',
      'WMS access with live dashboards',
      'Pick, pack, label & kitting included',
      'SLA-backed dispatch performance',
    ],
    highlighted: true,
  },
  {
    name: 'Dedicated Warehouse',
    icon: 'building',
    description:
      'An exclusive facility configured for your products, processes and compliance needs under a long-term contract.',
    features: [
      'Exclusive space & custom racking',
      'Custom layouts and dock planning',
      'Branded staffing under your SOPs',
      'Safety & compliance audits',
    ],
    highlighted: false,
  },
] as const;

export const ESTIMATOR = {
  cities: ['Ahilyanagar', 'Wagholi (Pune)'],
  // DUMMY RATES — indicative INR per sq. ft. per month
  rates: {
    dry: { min: 14, max: 20 },
    cold: { min: 32, max: 45 },
    open: { min: 8, max: 12 },
  } as Record<'dry' | 'cold' | 'open', { min: number; max: number }>,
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

export const DUMMY_SKU_ROWS = [
  { sku: 'SKU-4821', product: 'Agro Seeds 25kg', qty: 320, zone: 'A-01', status: 'In Stock', fifo: '12 Nov 2026' },
  { sku: 'SKU-1109', product: 'Engine Oil 5L', qty: 145, zone: 'B-04', status: 'Low Stock', fifo: '28 Oct 2026' },
  { sku: 'SKU-7730', product: 'Packaged Foods Carton', qty: 608, zone: 'C-02', status: 'In Stock', fifo: '01 Dec 2026' },
  { sku: 'SKU-2254', product: 'Auto Components', qty: 96, zone: 'D-07', status: 'Dispatch Due', fifo: '15 Nov 2026' },
] as const;

export const DUMMY_MOVEMENTS = [
  { id: 'IN-8842', type: 'Inbound', detail: '3 pallets — Agro Seeds from Nashik', time: '09:42', status: 'Completed' },
  { id: 'OUT-5517', type: 'Outbound', detail: '12 cartons — Auto Components to Nagpur', time: '11:15', status: 'In Transit' },
  { id: 'IN-8843', type: 'Inbound', detail: '8 pallets — Packaged Foods from Pune', time: '13:05', status: 'Completed' },
  { id: 'OUT-5518', type: 'Outbound', detail: '5 pallets — Engine Oil to Aurangabad', time: '15:30', status: 'Scheduled' },
] as const;

export const DUMMY_ALERTS = [
  { level: 'warning', text: 'SKU-1109 (Engine Oil 5L) below reorder level — 145 units left.' },
  { level: 'critical', text: 'Dispatch OUT-5518 scheduled for 15:30 — dock bay not assigned yet.' },
  { level: 'info', text: 'Cycle count for Zone C completed — 100% match, no variance.' },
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
  'FMCG & Packaged Foods',
  'Agriculture & Seeds',
  'Auto Components',
  'Chemicals & Paints',
  'Retail & E-commerce',
  'Electronics & Appliances',
  'Pharma & Wellness',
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
    text: 'The shared storage model cut our fixed costs significantly during the off-season. Flexible and transparent billing.',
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
      a: 'We currently operate two facilities in Maharashtra — one on Nagar-Manmad Road in Ahilyanagar and one at Wagholi in Pune. Both are managed by our own trained teams.',
    },
    {
      q: 'Do you work with small and seasonal businesses?',
      a: 'Yes. Our shared storage model lets you start with as little as a few pallets and scale up during peak season without long-term commitments.',
    },
    {
      q: 'Which industries do you serve?',
      a: 'We serve FMCG, agriculture and seeds, auto components, chemicals, retail and e-commerce, electronics, pharma and building materials, among others.',
    },
  ],
  'Storage & Safety': [
    {
      q: 'How is my goods kept safe?',
      a: 'Facilities run 24x7 CCTV surveillance, controlled access, scheduled pest control and fire safety equipment, with power backup to keep monitoring active at all times.',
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
      a: 'Pricing depends on space type, volume, duration and services such as pick-pack or kitting. Use our online estimator for an indicative range, then request a custom quote.',
    },
    {
      q: 'What is the minimum contract period?',
      a: 'Shared storage can start from a single month. Managed fulfillment and dedicated warehouse plans are typically quoted with longer terms for better rates.',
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

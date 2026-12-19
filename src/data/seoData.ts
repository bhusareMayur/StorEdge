export const SITE_URL = 'https://storedge.vercel.app';
export const SITE_NAME = 'StorEdge Solutions';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

export interface PageSeo {
  title: string;
  description: string;
  path?: string;
  noindex?: boolean;
}

export const PAGE_SEO = {
  home: {
    path: '/',
    title: 'StorEdge Solutions | Smart & Secure Warehousing Across India',
    description:
      'Smart and secure B2B warehousing across India — serving Ahilyanagar, Pune, Chakan, Chh. Sambhaji Nagar, Mumbai, and Panvel with reliable logistics support.',
  },
  services: {
    path: '/services',
    title: 'Warehousing Services | StorEdge Solutions',
    description:
      'B2B warehousing, safe and secure storage, WMS inventory management, pick-pack fulfillment, kitting, and logistics distribution across India.',
  },
  models: {
    path: '/models',
    title: 'Warehouse Storage Models | StorEdge Solutions',
    description:
      'Pharmaceutical GMP warehouses (BTS mode), Temperature Control, Cold Storage (2°C to 8°C, -20°C, -40°C), Ambient & Regular, Acid Storage, and Open Yard solutions.',
  },
  estimator: {
    path: '/estimator',
    title: 'Warehouse Space Estimator | StorEdge Solutions',
    description:
      'Estimate recommended warehousing floor space in sq. ft. by city, storage type, pallet count or area, and duration with the StorEdge Space Estimator.',
  },
  team: {
    path: '/team',
    title: 'Our Leadership Team | StorEdge Solutions',
    description:
      'Meet the StorEdge Solutions leadership and operations team: Mr. Dattatray Harale, Mr. Abhijit Chintamani, Mr. Tushar Lahare, and Mr. Rohit Akolkar.',
  },
  locations: {
    path: '/locations',
    title: 'Our Current Warehouse Locations | StorEdge Solutions',
    description:
      'Current StorEdge Solutions warehouse locations at Shendra MIDC and Bidkin MIDC in Chh. Sambhaji Nagar, along with facilities in Ahilyanagar and Chakan.',
  },
  faq: {
    path: '/faq',
    title: 'Frequently Asked Questions | StorEdge Solutions',
    description:
      'Answers on multiple warehouse locations, industries served including Pharmaceutical with GMP norms and FMCG, 24×7 safety readiness, and how pricing is calculated.',
  },
  contact: {
    path: '/contact',
    title: 'Contact & Get a Quote | StorEdge Solutions',
    description:
      'Reach Mr. Abhijit Chintamani (+91 86003 95937) at StorEdge Solutions — Head Office in Savedi, Ahilyanagar and Branch Office in Wagholi, Pune.',
  },
  notFound: {
    title: 'Page Not Found | StorEdge Solutions',
    description: 'The requested page could not be found on StorEdge Solutions.',
    noindex: true,
  },
} as const satisfies Record<string, PageSeo>;

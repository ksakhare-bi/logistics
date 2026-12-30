export type FreightModeId = 'road' | 'shipping' | 'air' | 'train';

export interface FreightMode {
  id: FreightModeId;
  number: string;
  title: string;
  shortDesc: string;
  description: string;
  transitTime: string;
  incoterms: string;
  capacity: string;
  image: string;
  imageAlt: string;
  corridors: string[];
}

export interface ShipmentBooking {
  id: string;
  title: string;
  client: string;
  route: string;
  amount: string;
  numericAmount: number;
  mode: 'Ocean FCL' | 'Air Charter' | 'Rail Express' | 'Road FTL';
}

export interface BookingPeriodData {
  label: 'Today' | 'This Week' | 'This Month';
  total: string;
  shipmentsCount: string;
  items: ShipmentBooking[];
}

export interface ProcessStep {
  id: string;
  step: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  rating: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  tagline: string;
  initials: string;
  accentBg: string;
}

export interface GlobalHub {
  id: string;
  city: string;
  country: string;
  portCode: string;
  address: string;
  phone: string;
  hours: string;
  x: number; // SVG 0-1000 coordinate
  y: number; // SVG 0-480 coordinate
  image: string;
  tooltipSide: 'right' | 'left' | 'top';
}

export interface TrackingMilestone {
  stage: string;
  location: string;
  timestamp: string;
  detail: string;
  status: 'completed' | 'current' | 'upcoming';
}

export interface TrackingRecord {
  id: string;
  container: string;
  mode: string;
  origin: string;
  destination: string;
  eta: string;
  status: 'In Transit' | 'Customs Cleared' | 'Out for Delivery';
  weight: string;
  vesselOrFlight: string;
  incoterm: string;
  progress: number;
  milestones: TrackingMilestone[];
}

export const MARQUEE_ITEMS = [
  { text: 'GLOBAL FREIGHT', color: 'text-white' },
  { text: 'LOGISTICS', color: 'text-[#7B61FF]' },
  { text: 'SHIPPING', color: 'text-white' },
  { text: 'TRACKING', color: 'text-[#2ECC87]' },
  { text: 'AIR CARGO', color: 'text-[#FF9500]' },
  { text: 'CUSTOMS CLEARANCE', color: 'text-white' },
];

export const FREIGHT_MODES: FreightMode[] = [
  {
    id: 'road',
    number: '01.',
    title: 'Road Freight',
    shortDesc: 'Cross-border FTL & LTL fleets with sealed GPS telemetry.',
    description:
      'Dedicated European, North American, and GCC cross-border trucking covering full-truckload (FTL), consolidated LTL, bonded transit, and temperature-controlled reefers with door-to-door proof of delivery.',
    transitTime: '1–5 Business Days',
    incoterms: 'EXW, DAP, DDP',
    capacity: 'Up to 24 Tonnes / Trailer',
    image: '/images/mode-road.jpg',
    imageAlt: 'Modern white freight semi-truck driving along coastal international highway',
    corridors: ['Rotterdam → Milan', 'Houston → Monterrey', 'Singapore → Kuala Lumpur'],
  },
  {
    id: 'shipping',
    number: '02.',
    title: 'Shipping Freight',
    shortDesc: 'Deep-sea FCL & LCL ocean cargo connecting 140+ major ports.',
    description:
      'Priority contract allocations with tier-one ocean carriers for 20ft, 40ft high-cube, flat-rack, and reefer containers. End-to-end bill of lading, port drayage, and customs brokerage included.',
    transitTime: '12–28 Days Port-to-Port',
    incoterms: 'FOB, CIF, CFR, DDP',
    capacity: '20ft / 40ft HC / Breakbulk',
    image: '/images/mode-ship.jpg',
    imageAlt: 'Top-down aerial view of container ship crossing turquoise ocean water',
    corridors: ['Shanghai → Rotterdam', 'Busan → Los Angeles', 'Mumbai → Hamburg'],
  },
  {
    id: 'air',
    number: '03.',
    title: 'Air Freight',
    shortDesc: 'Next-flight-out express and dedicated wide-body charters.',
    description:
      'Time-critical international air cargo for pharmaceuticals, semiconductors, automotive assemblies, and high-value retail. IATA-certified dangerous goods handling and direct ramp-to-door clearance.',
    transitTime: '24–72 Hours Airport-to-Airport',
    incoterms: 'CIP, CPT, DAP, DDP',
    capacity: '100 kg – 120 Tonnes Charter',
    image: '/images/air-freight.jpg',
    imageAlt: 'White cargo jet climbing steeply through clear blue sunset sky',
    corridors: ['Frankfurt → Chicago', 'Tokyo → Zurich', 'Dubai → London'],
  },
  {
    id: 'train',
    number: '04.',
    title: 'Train Freight',
    shortDesc: 'Low-emission intercontinental rail links between Asia and Europe.',
    description:
      'Fast, predictable block-train services linking major industrial zones in China, Central Asia, and Europe—balancing ocean cost efficiency with up to 50% faster inland transit times.',
    transitTime: '10–16 Days Terminal-to-Terminal',
    incoterms: 'FCA, DAP, DDP',
    capacity: '40ft Container / Block Train',
    image: '/images/mode-train.jpg',
    imageAlt: 'Double-stacked intercontinental freight train crossing golden-hour viaduct',
    corridors: ['Chongqing → Duisburg', 'Xi’an → Warsaw', 'Rotterdam → Vienna'],
  },
];

export const BOOKING_PERIODS: Record<'Today' | 'This Week' | 'This Month', BookingPeriodData> = {
  Today: {
    label: 'Today',
    total: '$311,290',
    shipmentsCount: '18 active departures',
    items: [
      {
        id: 'bk-1',
        title: 'Steel Core Shipment',
        client: 'Jonathan Trott · Hamburg → Chicago',
        route: 'DEHAM → USCHI',
        amount: '$248,750',
        numericAmount: 248750,
        mode: 'Ocean FCL',
      },
      {
        id: 'bk-2',
        title: 'Motorcar Parts Cargo',
        client: 'Cameron Green · Busan → Rotterdam',
        route: 'KRPUS → NLRTM',
        amount: '$62,540',
        numericAmount: 62540,
        mode: 'Air Charter',
      },
    ],
  },
  'This Week': {
    label: 'This Week',
    total: '$1,482,600',
    shipmentsCount: '94 active departures',
    items: [
      {
        id: 'bk-3',
        title: 'EV Battery Modules',
        client: 'Nordic Volt AB · Shanghai → Gothenburg',
        route: 'CNSHA → SEGOT',
        amount: '$942,100',
        numericAmount: 942100,
        mode: 'Ocean FCL',
      },
      {
        id: 'bk-4',
        title: 'Cold-Chain Biologics',
        client: 'Zenith Med · Tokyo → Zurich',
        route: 'NRT → ZRH',
        amount: '$540,500',
        numericAmount: 540500,
        mode: 'Air Charter',
      },
    ],
  },
  'This Month': {
    label: 'This Month',
    total: '$6,240,850',
    shipmentsCount: '412 active departures',
    items: [
      {
        id: 'bk-5',
        title: 'Industrial Turbines',
        client: 'Apex Energy · Genoa → Houston',
        route: 'ITGOA → USHOU',
        amount: '$4,180,000',
        numericAmount: 4180000,
        mode: 'Ocean FCL',
      },
      {
        id: 'bk-6',
        title: 'Rail Electronics Batch',
        client: 'KronoTech · Chongqing → Duisburg',
        route: 'CNCKG → DEDUI',
        amount: '$2,060,850',
        numericAmount: 2060850,
        mode: 'Rail Express',
      },
    ],
  },
};

export const WAREHOUSE_FEATURES = [
  {
    id: 'insurance',
    title: 'Cargo Insurance',
    description:
      'All-risk marine, air, and multimodal cargo coverage up to $10M per bill of lading with instant digital certificates and rapid claims desk.',
    accent: '#7B61FF',
    bgTint: 'bg-[#7B61FF]/12',
    icon: 'shield' as const,
  },
  {
    id: 'tracking',
    title: 'Online Tracking',
    description:
      'Live AIS vessel telemetry, flight milestones, IoT shock and temperature sensors, and automated ETA alerts pushed straight to your ERP.',
    accent: '#FF9500',
    bgTint: 'bg-[#FF9500]/12',
    icon: 'pin' as const,
  },
  {
    id: 'checking',
    title: 'Box Checking & Customs',
    description:
      'Pre-arrival HS-code classification, export packing inspection, AEO-certified brokerage, and automated duties clearance across 140+ countries.',
    accent: '#2ECC87',
    bgTint: 'bg-[#2ECC87]/12',
    icon: 'box' as const,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'warehouse',
    step: '01/',
    title: 'WAREHOUSE',
    description: 'Barcode-verified receiving, bonded racking, and export consolidation at origin hubs.',
    image: '/images/process-warehouse.jpg',
    imageAlt: 'Warehouse supervisor in orange vest inspecting inventory with a digital tablet',
  },
  {
    id: 'lifter',
    step: '02/',
    title: 'PORT HANDLING',
    description:
      'Certified crane and container bay teams ensure precision staging, sealed inspection, and damage-free loading of every pallet and container.',
    image: '/images/port-workers.jpg',
    imageAlt: 'Two port logistics specialists in safety helmets inspecting stacked shipping containers',
    featured: true,
  },
  {
    id: 'delivery',
    step: '03/',
    title: 'FINAL-MILE FLEET',
    description: 'Scheduled cross-border and regional commercial delivery with signed digital proof of handover.',
    image: '/images/mode-road.jpg',
    imageAlt: 'Modern white freight semi-truck driving along coastal international highway',
  },
  {
    id: 'customs',
    step: '04/',
    title: 'RAIL & CUSTOMS',
    description: 'Licensed customs brokers clearing tariffs ahead of arrival for seamless intermodal rail handoff.',
    image: '/images/mode-train.jpg',
    imageAlt: 'Intercontinental double-stacked freight train crossing viaduct at sunset',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    rating: '4.8',
    quote:
      'Top-notch international logistics with dedicated customs support and zero port surprises across our transatlantic steel shipments.',
    name: 'Martin Edwards',
    role: 'General Manager',
    company: 'Nordic Steel AB',
    tagline: 'Reliable global freight partner',
    initials: 'ME',
    accentBg: 'bg-[#012255] text-white',
  },
  {
    id: 't-2',
    rating: '4.7',
    quote:
      'We rely on Movexa’s charter and ocean allocation teams every quarter. Their real-time milestone visibility changed how we plan inventory.',
    name: 'James Atkinson',
    role: 'VP Supply Chain',
    company: 'Harborline Motors',
    tagline: 'Accurate support, full dedication',
    initials: 'JA',
    accentBg: 'bg-[#FF9500] text-white',
  },
  {
    id: 't-3',
    rating: '4.9',
    quote:
      'Exceptional 24/7 cold-chain oversight for time-sensitive pharma cargo. Every audit certificate and customs form arrived ahead of touch-down.',
    name: 'Priya Ramanathan',
    role: 'Export Director',
    company: 'Zenith Medical',
    tagline: 'Seamless air & customs desk',
    initials: 'PR',
    accentBg: 'bg-[#7B61FF] text-white',
  },
  {
    id: 't-4',
    rating: '4.9',
    quote:
      'Combining ocean FCL with Duisburg rail cut our Asia–Europe lead times by 11 days while keeping landed freight costs predictable.',
    name: 'Sofia Mendes',
    role: 'Operations Head',
    company: 'Atlantic Foods Group',
    tagline: 'Multimodal routing mastery',
    initials: 'SM',
    accentBg: 'bg-[#2ECC87] text-[#012255]',
  },
];

export const GLOBAL_HUBS: GlobalHub[] = [
  {
    id: 'ny',
    city: 'New York',
    country: 'United States',
    portCode: 'USNYC',
    address: '4621 Portside Ave, Newark / NY Harbor, NJ 07114',
    phone: '+1 (800) 482-7390',
    hours: '24/7 Terminal Ops',
    x: 265,
    y: 175,
    image: '/images/hero-port.jpg',
    tooltipSide: 'right',
  },
  {
    id: 'rotterdam',
    city: 'Rotterdam',
    country: 'Netherlands (EU HQ)',
    portCode: 'NLRTM',
    address: 'Maasvlakte Boulevard 48, 3199 KZ Rotterdam',
    phone: '+31 10 808 4210',
    hours: '24/7 Bonded Hub',
    x: 495,
    y: 138,
    image: '/images/mode-ship.jpg',
    tooltipSide: 'right',
  },
  {
    id: 'dubai',
    city: 'Dubai',
    country: 'United Arab Emirates',
    portCode: 'AEJEA',
    address: 'Jebel Ali Free Zone South, Plot S-402, Dubai',
    phone: '+971 4 881 9400',
    hours: '24/7 Sea-Air Bridge',
    x: 618,
    y: 222,
    image: '/images/ocean-freight.jpg',
    tooltipSide: 'left',
  },
  {
    id: 'singapore',
    city: 'Singapore',
    country: 'Singapore (APAC HQ)',
    portCode: 'SGSIN',
    address: '12 Tuas South Link 1, PSA Mega Hub, SG 636922',
    phone: '+65 6909 3410',
    hours: '24/7 Transshipment',
    x: 752,
    y: 288,
    image: '/images/port-workers.jpg',
    tooltipSide: 'left',
  },
  {
    id: 'tokyo',
    city: 'Tokyo',
    country: 'Japan',
    portCode: 'JPTYO',
    address: 'Aomi Container Terminal 4-Chome, Koto-ku, Tokyo',
    phone: '+81 3 5500 7128',
    hours: '24/7 Air & Ocean',
    x: 842,
    y: 185,
    image: '/images/mode-train.jpg',
    tooltipSide: 'left',
  },
];

export const TRACKING_RECORDS: Record<string, TrackingRecord> = {
  'MVX-904821': {
    id: 'MVX-904821',
    container: 'MSCU 748291-4 · 40ft HC',
    mode: 'Ocean FCL + Rail',
    origin: 'Shanghai (CNSHA)',
    destination: 'Rotterdam (NLRTM)',
    eta: 'Jan 06, 2027 · 08:30 CET',
    status: 'In Transit',
    weight: '22,480 kg',
    vesselOrFlight: 'MV Nordic Meridian (V.412W)',
    incoterm: 'CIF Rotterdam',
    progress: 68,
    milestones: [
      {
        stage: 'Gate-In & Export Customs',
        location: 'Yangshan Deep-Water Port, Shanghai',
        timestamp: 'Dec 14, 2026 · 14:20 CST',
        detail: 'Seal verified (#SL-88241). Export manifest cleared with zero holds.',
        status: 'completed',
      },
      {
        stage: 'Vessel Departed Origin',
        location: 'Shanghai → Suez Maritime Corridor',
        timestamp: 'Dec 16, 2026 · 03:10 CST',
        detail: 'Loaded on MV Nordic Meridian, Bay 18 Row 04. IoT logger active (14.2°C).',
        status: 'completed',
      },
      {
        stage: 'Transshipment & Customs Pre-Clear',
        location: 'Suez Canal · En Route to Europe',
        timestamp: 'Dec 30, 2026 · 11:05 UTC',
        detail: 'EU ICS2 pre-arrival filing accepted by Rotterdam customs desk.',
        status: 'current',
      },
      {
        stage: 'Arrival & Bonded Drayage',
        location: 'Maasvlakte II Terminal, Rotterdam',
        timestamp: 'Est. Jan 06, 2027',
        detail: 'Scheduled rail transfer to Duisburg inland distribution center.',
        status: 'upcoming',
      },
    ],
  },
  'MVX-773104': {
    id: 'MVX-773104',
    container: 'AWB 176-48291044 · Cold-Chain',
    mode: 'Air Charter Express',
    origin: 'Tokyo Narita (NRT)',
    destination: 'Zurich Airport (ZRH)',
    eta: 'Dec 31, 2026 · 05:15 CET',
    status: 'Customs Cleared',
    weight: '1,840 kg',
    vesselOrFlight: 'Flight MVX-704 (B777F)',
    incoterm: 'DDP Zurich',
    progress: 86,
    milestones: [
      {
        stage: 'Pharma Inspection & ULD Build',
        location: 'Narita Cargo Terminal 2, Tokyo',
        timestamp: 'Dec 29, 2026 · 09:40 JST',
        detail: 'Active thermal container locked at +4.0°C with battery backup verified.',
        status: 'completed',
      },
      {
        stage: 'Airborne Departed NRT',
        location: 'Direct Polar Cargo Route',
        timestamp: 'Dec 29, 2026 · 17:05 JST',
        detail: 'Cleared flight corridor; continuous satellite telemetry active.',
        status: 'completed',
      },
      {
        stage: 'Import Customs Cleared',
        location: 'Zurich Cargo Center, Switzerland',
        timestamp: 'Dec 30, 2026 · 10:12 CET',
        detail: 'Swissmedic documentation approved; priority ramp offload queued.',
        status: 'current',
      },
      {
        stage: 'Final-Mile Cold Van Delivery',
        location: 'Basel BioTech Campus',
        timestamp: 'Est. Dec 31, 2026',
        detail: 'Direct GDP-certified courier scheduled with recipient signature.',
        status: 'upcoming',
      },
    ],
  },
  'MVX-512098': {
    id: 'MVX-512098',
    container: 'MVXU 220194-8 · 40ft Standard',
    mode: 'Intercontinental Rail',
    origin: 'Chongqing (CNCKG)',
    destination: 'Duisburg (DEDUI)',
    eta: 'Delivered Dec 29, 2026',
    status: 'Out for Delivery',
    weight: '18,920 kg',
    vesselOrFlight: 'Block Train CRX-88',
    incoterm: 'DAP Duisburg',
    progress: 94,
    milestones: [
      {
        stage: 'Rail Yard Loading',
        location: 'Tuanjiecun Hub, Chongqing',
        timestamp: 'Dec 15, 2026 · 19:00 CST',
        detail: 'Container sealed and assigned to Eurasia Express Block Train CRX-88.',
        status: 'completed',
      },
      {
        stage: 'Border Gauge Transfer',
        location: 'Malaszewicze, Poland',
        timestamp: 'Dec 25, 2026 · 07:45 CET',
        detail: 'Completed EU entry inspection and gauge transfer without delay.',
        status: 'completed',
      },
      {
        stage: 'Out for Final Delivery',
        location: 'Duisburg Intermodal Terminal',
        timestamp: 'Dec 30, 2026 · 06:30 CET',
        detail: 'Dispatched on GPS-sealed truck #TR-448 to receiver warehouse.',
        status: 'current',
      },
    ],
  },
};

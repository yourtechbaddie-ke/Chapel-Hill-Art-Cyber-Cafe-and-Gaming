export type PageId =
  | 'home'
  | 'services'
  | 'pricing'
  | 'gallery'
  | 'reviews'
  | 'about'
  | 'contact';

export type ServiceDivision = 'cyber' | 'creative' | 'gaming';

export interface OperatingHourEntry {
  day: string;
  dayIndex: number; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  open24: number; // e.g., 9 for 09:00
  close24: number; // e.g., 20 for 20:00
  label: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  whatsappMessage: string;
  priceLabel?: string;
}

export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  disclaimer?: string;
  defaultWhatsappMessage: string;
  items: ServiceItem[];
}

export interface GamingExperience {
  id: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  whatsappMessage: string;
  badgeLabel: string;
}

export interface GamingPackage {
  id: string;
  name: string;
  experience: string;
  duration: string;
  priceKsh: string;
  participants: string;
  description: string;
}

export interface TournamentEvent {
  id: string;
  eventName: string;
  game: string;
  dateLabel: string;
  scheduleWindow: string;
  entryFeeKsh: string;
  format: string;
  prizeSummary: string;
  registrationInfo: string;
  participationDetails: string;
  spotsTotal: number;
  image?: string;
}

export type LeaderboardDivision =
  | 'FC25 / FC26'
  | 'WRC 10 & GT7'
  | 'Call of Duty';

export interface LeaderboardEntry {
  id: string;
  division: LeaderboardDivision;
  rank: number;
  gamertag: string;
  playerName: string;
  area: string;
  statPrimary: string;
  statSecondary: string;
  highlightNote: string;
}

export interface PricingEntry {
  id: string;
  service: string;
  unit: string;
  priceKsh: string;
  note?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category:
    | 'Cyber Café'
    | 'Gaming Stations'
    | 'PS5 Gaming'
    | 'Driving Simulation'
    | 'Virtual Reality'
    | 'Creative Services'
    | 'Business Environment';
}

export type FaqCategory =
  | 'PS5 & Gaming'
  | 'Printing & Formats'
  | 'Cyber & Portals';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  whatsappPreset?: string;
}

export type TestimonialCategory =
  | 'Cyber & Print'
  | 'Gaming & Simulators'
  | 'Creative Studio';

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  service: string;
  category: TestimonialCategory;
  rating: number;
  quote: string;
}

export const BUSINESS_CONFIG = {
  name: 'Chapel Hill Art Cyber Cafe & Gaming',
  tagline: 'Your Digital Hub. Your Gaming Destination.',
  campaignHeadline: 'Where Technology Meets Imagination.',
  address: {
    line1: 'Tani Park, Shop No. 1',
    area: 'Katani',
    county: 'Machakos',
    country: 'Kenya',
    full: 'Tani Park, Shop No. 1, Katani, Machakos, Kenya',
    mapSearchQuery: 'Tani Park, Katani, Machakos, Kenya',
  },
  contact: {
    phoneDisplay: '+2540114423258',
    phoneHref: 'tel:+2540114423258',
    whatsappNumber: '2540114423258',
    whatsappBaseUrl: 'https://wa.me/2540114423258',
    // Email intentionally omitted until verified by the business owner.
  },
  timezone: 'Africa/Nairobi',
  operatingHours: [
    { day: 'Monday', dayIndex: 1, open24: 8, close24: 20, label: '8:00 AM – 8:00 PM' },
    { day: 'Tuesday', dayIndex: 2, open24: 8, close24: 20, label: '8:00 AM – 8:00 PM' },
    { day: 'Wednesday', dayIndex: 3, open24: 8, close24: 20, label: '8:00 AM – 8:00 PM' },
    { day: 'Thursday', dayIndex: 4, open24: 8, close24: 20, label: '8:00 AM – 8:00 PM' },
    { day: 'Friday', dayIndex: 5, open24: 8, close24: 20, label: '8:00 AM – 8:00 PM' },
    { day: 'Saturday', dayIndex: 6, open24: 8, close24: 20, label: '8:00 AM – 8:00 PM' },
    { day: 'Sunday', dayIndex: 0, open24: 14, close24: 20, label: '2:00 PM – 8:00 PM' },
  ] as OperatingHourEntry[],
  colors: {
    obsidianVoid: '#09090B',
    gunmetal: '#111216',
    forgedSlate: '#191B22',
    tungstenSteel: '#2A2D37',
    deepTeal: '#0E5A6A',
    deepTealBright: '#137A8C',
    iceBlue: '#7DD3FC',
    frostIce: '#BAE6FD',
    titaniumMist: '#E4E4E7',
    ashSilver: '#A1A1AA',
  },
  assets: {
    logo: '/assets/aistudio/chapel_hill_logo_hd.png',
    heroDesk: '/assets/aistudio/8b12271a-3269-4a16-8478-b61530274d26_228e295a.jpeg',
    ps5DualSense: '/assets/aistudio/8cda5ae0-7f6f-4eeb-a8e4-e7ce7f539ad4_bf12dd27.jpeg',
    cyberBooth: '/assets/aistudio/8e8f3591-83d3-4136-b2e1-01ba97ef43d0_80bb1d56.jpeg',
    editorialCards: '/assets/aistudio/540fba5c-8fa3-4e74-b3ad-fbf23ed12690_d3725da2.jpeg',
    largeFormatPrinter: '/assets/aistudio/0689f59b-b595-430f-8f0f-cabb79f5ade1_4fc0a499.jpeg',
    xboxControllers: '/assets/aistudio/795c4ddc-0f7c-43f7-815a-7535f6614f7d_e8f98b8c.jpeg',
    gtaPoster: '/assets/aistudio/5799f875-5d61-422c-b646-ba0894073d1b_403a856a.jpeg',
    controllerHands: '/assets/aistudio/5846c6a9-bc84-495f-a46b-a1d02bc3fef7_1d01f986.jpeg',
    rogWorkstation: '/assets/aistudio/b81f47ad-f3e6-4eff-b9fd-e8f023d26897_be59277a.jpeg',
    consoleArchive: '/assets/aistudio/c38012bc-7807-4ca8-add1-d82667a26729_4fdd2627.jpeg',
    vrExperience: '/assets/aistudio/d0fdaaa5-38d5-44d2-b6a6-cfcff914cb80_f4c2ffe4.jpeg',
    printBrochures: '/assets/aistudio/edea1fdb-0ed1-4b2c-8670-ddfed0653c55_f5c70102.jpeg',
    inkjetPrinthead: '/assets/aistudio/f7c7f215-fa55-44c9-947c-592bc679fa4e_cd43dd95.jpeg',
    gtaVTrio: '/assets/aistudio/464448b9-6e67-45ad-ae51-fd7c730b13de_9a77d503.jpeg',
    codModernWarfare: '/assets/aistudio/670a5f64-5e5e-4c3c-aa40-f720fac58d75_aea0cd31.jpeg',
    drivingRig: '/assets/aistudio/80c07cc5-4c47-4a3f-b39e-b9471635ca55_6ac1e85b.jpeg',
    heroCyberEye: '/assets/aistudio/hero_cyber_eye_cropped.jpeg',
  },
  pageCovers: {
    services: '/assets/aistudio/965f4263-4c5e-42e4-994d-1b62e26eac0e_e87f16f5.jpeg',
    pricing: '/assets/aistudio/19efced6-8a57-4897-a5e7-c7b95e24deb3_ca98f0b2.jpeg',
    gallery: '/assets/aistudio/b0e06f64-ae9b-476e-8cd4-9adf5cddb482_c0d8ebf6.jpeg',
    reviews: '/assets/aistudio/b64c2e96-daf2-46a3-86ba-5c7ce4cd7fae_d6cf260a.jpeg',
    about: '/assets/aistudio/960a69d9-5af6-4ce9-b3e3-c844d0826e88_2200cea8.jpeg',
    contact: '/assets/aistudio/351b9706-4398-4597-bb94-6fb655f2fbad_5b7d5b8c.jpeg',
  } as Record<'services' | 'pricing' | 'gallery' | 'reviews' | 'about' | 'contact', string>,
  whatsappPresets: {
    general: 'Hello Chapel Hill! I would like to learn more about your services.',
    cyber: 'Hello Chapel Hill! I would like to inquire about your cyber services.',
    printing: 'Hello Chapel Hill! I would like to inquire about your printing and document services.',
    creative: 'Hello Chapel Hill! I am interested in your graphic design and branding services.',
    ps5: 'Hello Chapel Hill! I would like to inquire about PS5 gaming availability and rates.',
    gta: 'Hello Chapel Hill! I would like to inquire about playing Grand Theft Auto V (GTA V).',
    gtaVi: 'Hello Chapel Hill! Please keep me updated when Grand Theft Auto VI (GTA VI) arrives at your gaming lounge.',
    cod: 'Hello Chapel Hill! I would like to inquire about Call of Duty gaming.',
    driving: 'Hello Chapel Hill! I would like to inquire about your car driving simulation.',
    vr: 'Hello Chapel Hill! I would like to inquire about your Virtual Reality gaming experience.',
    tournaments: 'Hello Chapel Hill! I would like to know about your gaming competitions and tournaments.',
    pricingCyber: 'Hello Chapel Hill! Could you share your current pricing for cyber and printing services?',
    pricingGaming: 'Hello Chapel Hill! Could you share your current gaming session rates and packages?',
  },
};

export const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'All Services' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const CYBER_SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'computer-internet',
    number: '01',
    title: 'Computer & Internet Services',
    subtitle: 'Reliable workstations, high-speed internet access, and professional document workflows.',
    defaultWhatsappMessage: 'Hello Chapel Hill! I would like to inquire about your computer and internet services.',
    items: [
      {
        id: 'computer-access',
        name: 'Computer Access',
        description: 'Clean, comfortable desktop workstations ready for personal, academic, and business work.',
        icon: 'Monitor',
        whatsappMessage: 'Hello Chapel Hill! I would like to inquire about computer access.',
      },
      {
        id: 'internet-browsing',
        name: 'Internet Browsing',
        description: 'Fast, dependable web connectivity for research, portals, communication, and downloads.',
        icon: 'Globe',
        whatsappMessage: 'Hello Chapel Hill! I would like to inquire about internet browsing.',
        priceLabel: 'KES 2 / min',
      },
      {
        id: 'typing-services',
        name: 'Type Setting & Typing Services',
        description: 'Accurate type setting and typing of letters, manuscripts, school assignments, and official correspondence.',
        icon: 'Keyboard',
        whatsappMessage: 'Hello Chapel Hill! I need assistance with type setting and typing services.',
        priceLabel: 'KES 30 / page',
      },
      {
        id: 'document-preparation',
        name: 'Document Preparation',
        description: 'Drafting and structuring clean digital documents tailored for academic, business, or personal use.',
        icon: 'FileText',
        whatsappMessage: 'Hello Chapel Hill! I would like help with document preparation.',
      },
      {
        id: 'cv-resume',
        name: 'CV and Résumé Creation',
        description: 'Structured, readable CVs and résumés formatted clearly for modern job applications (Basic KES 100 · Standard KES 150).',
        icon: 'Briefcase',
        whatsappMessage: 'Hello Chapel Hill! I would like to create or update my CV/résumé.',
        priceLabel: 'KES 100 (Basic) · KES 150 (Std)',
      },
      {
        id: 'document-formatting',
        name: 'Professional Document Formatting',
        description: 'Consistent typography, margins, headers, and layout cleanup for reports and proposals.',
        icon: 'AlignLeft',
        whatsappMessage: 'Hello Chapel Hill! I need professional document formatting.',
      },
      {
        id: 'online-research',
        name: 'Online Research',
        description: 'Guided information lookup, source gathering, and digital reference support.',
        icon: 'Search',
        whatsappMessage: 'Hello Chapel Hill! I would like assistance with online research.',
      },
      {
        id: 'email-setup',
        name: 'Email Setup and Configuration',
        description: 'Creating new email addresses and configuring inbox access cleanly on your device.',
        icon: 'Mail',
        whatsappMessage: 'Hello Chapel Hill! I need help with email setup and configuration.',
      },
      {
        id: 'document-downloading',
        name: 'Document Downloading',
        description: 'Retrieving official PDFs, attachments, portal certificates, and study materials.',
        icon: 'Download',
        whatsappMessage: 'Hello Chapel Hill! I need assistance downloading documents.',
      },
      {
        id: 'document-uploading',
        name: 'Document Uploading',
        description: 'Preparing file sizes, formats, and portal submissions for applications and forms.',
        icon: 'Upload',
        whatsappMessage: 'Hello Chapel Hill! I need help uploading documents to an online portal.',
      },
      {
        id: 'powerpoint-presentations',
        name: 'PowerPoint Presentations',
        description: 'Clean slide decks structured clearly for school projects, pitches, and meetings.',
        icon: 'Presentation',
        whatsappMessage: 'Hello Chapel Hill! I would like help preparing a PowerPoint presentation.',
      },
      {
        id: 'pdf-word-conversion',
        name: 'PDF and Word Document Conversion',
        description: 'Converting files smoothly between PDF, Word, and image formats while preserving layout.',
        icon: 'FileCode',
        whatsappMessage: 'Hello Chapel Hill! I need PDF and Word document conversion.',
      },
      {
        id: 'account-recovery-internet',
        name: 'Email and Account Recovery Assistance',
        description: 'Guided troubleshooting through official verification prompts to help regain account access.',
        icon: 'KeyRound',
        whatsappMessage: 'Hello Chapel Hill! I would like guidance with email or account recovery.',
      },
      {
        id: 'spreadsheet-preparation',
        name: 'Spreadsheet Preparation',
        description: 'Organizing tables, budgets, schedules, and structured data in Excel or spreadsheets.',
        icon: 'Table',
        whatsappMessage: 'Hello Chapel Hill! I need assistance preparing a spreadsheet.',
      },
    ],
  },
  {
    id: 'printing-documents',
    number: '02',
    title: 'Printing & Document Services',
    subtitle: 'Crisp black-and-white and full-colour output, finishing, and passport photo preparation.',
    defaultWhatsappMessage: BUSINESS_CONFIG.whatsappPresets.printing,
    items: [
      {
        id: 'bw-printing',
        name: 'Black-and-White Printing',
        description: 'Sharp monochrome printing for forms, notes, academic papers, and everyday paperwork.',
        icon: 'Printer',
        whatsappMessage: 'Hello Chapel Hill! I would like to inquire about black-and-white printing.',
        priceLabel: 'KES 10 / page',
      },
      {
        id: 'colour-printing',
        name: 'Colour Printing',
        description: 'Vibrant full-colour prints for charts, flyers, certificates, and presentation handouts.',
        icon: 'Palette',
        whatsappMessage: 'Hello Chapel Hill! I would like to inquire about colour printing.',
        priceLabel: 'KES 20 / page',
      },
      {
        id: 'photocopying',
        name: 'Photocopying',
        description: 'Clear single-page and multi-page document duplication in Black & White (KES 10/page) and Colour (KES 20/page) in Katani.',
        icon: 'Copy',
        whatsappMessage: 'Hello Chapel Hill! I would like to inquire about photocopying.',
        priceLabel: 'KES 10 (B/W) · KES 20 (Col)',
      },
      {
        id: 'document-scanning',
        name: 'Document Scanning',
        description: 'High-clarity PDF and image scans ready for email, USB transfer, or portal uploads.',
        icon: 'ScanLine',
        whatsappMessage: 'Hello Chapel Hill! I need document scanning services.',
        priceLabel: 'KES 20 / page',
      },
      {
        id: 'document-binding',
        name: 'Document Binding',
        description: 'Neat spiral binding for reports, proposals, booklets, and academic projects.',
        icon: 'BookOpen',
        whatsappMessage: 'Hello Chapel Hill! I would like to inquire about document binding.',
        priceLabel: 'KES 100',
      },
      {
        id: 'lamination',
        name: 'Lamination',
        description: 'Protective thermal lamination to preserve ID cards (KES 50) and A4 certificates, documents, or menus (KES 100).',
        icon: 'Layers',
        whatsappMessage: 'Hello Chapel Hill! I would like to inquire about document lamination.',
        priceLabel: 'KES 50 (ID) · KES 100 (A4)',
      },
      {
        id: 'passport-photo',
        name: 'Passport Photo',
        description: 'Formatted passport-size photo sizing and print preparation for applications (KES 50 per photo).',
        icon: 'Camera',
        whatsappMessage: 'Hello Chapel Hill! I need passport photos (KES 50 per photo).',
        priceLabel: 'KES 50 / photo',
      },
    ],
  },
  {
    id: 'government-applications',
    number: '03',
    title: 'Online Government & Application Services',
    subtitle: 'Independent cyber assistance for public portals, academic applications, and digital forms.',
    disclaimer:
      'Independent Cyber Assistance Notice: Chapel Hill Art Cyber Cafe & Gaming is an independent private cyber café and is not affiliated with or endorsed by eCitizen, KRA, HELB, SHA, or any government agency. We assist with form navigation and submissions under your supervision, cannot guarantee application approvals, and never retain your personal passwords or confidential records.',
    defaultWhatsappMessage: 'Hello Chapel Hill! I would like assistance with an online portal or application.',
    items: [
      {
        id: 'ecitizen-assistance',
        name: 'eCitizen Assistance',
        description: 'Independent cyber assistance navigating eCitizen portal forms, uploads, and downloads (KES 200 – 500 depending on service).',
        icon: 'Landmark',
        whatsappMessage: 'Hello Chapel Hill! I would like independent cyber assistance with eCitizen.',
        priceLabel: 'KES 200 – 500',
      },
      {
        id: 'kra-assistance',
        name: 'KRA Services & Tax-Related Assistance',
        description: 'Independent computer assistance with KRA iTax portal navigation, PIN retrieval steps, and filings.',
        icon: 'Receipt',
        whatsappMessage: 'Hello Chapel Hill! I would like assistance with KRA portal services.',
      },
      {
        id: 'helb-assistance',
        name: 'HELB Application Assistance',
        description: 'Guided form completion, document scanning, and portal upload help for HELB applications.',
        icon: 'GraduationCap',
        whatsappMessage: 'Hello Chapel Hill! I need cyber assistance with a HELB application.',
      },
      {
        id: 'sha-assistance',
        name: 'SHA Registration Assistance',
        description: 'Practical digital assistance for Social Health Authority (SHA) online registration steps.',
        icon: 'HeartHandshake',
        whatsappMessage: 'Hello Chapel Hill! I would like assistance with SHA online registration.',
      },
      {
        id: 'job-applications',
        name: 'Online Job Applications',
        description: 'Support formatting attachments, filling career portals, and submitting job applications.',
        icon: 'FileCheck',
        whatsappMessage: 'Hello Chapel Hill! I need help submitting an online job application.',
      },
      {
        id: 'school-applications',
        name: 'School Applications',
        description: 'Careful preparation and submission of primary, secondary, and college admission portals.',
        icon: 'School',
        whatsappMessage: 'Hello Chapel Hill! I need help with a school application.',
        priceLabel: 'KES 600',
      },
      {
        id: 'university-applications',
        name: 'University Applications',
        description: 'Guided assistance with KUCCPS, university portals, document scans, and intake forms.',
        icon: 'BookMarked',
        whatsappMessage: 'Hello Chapel Hill! I need assistance with a university application.',
      },
      {
        id: 'online-registrations',
        name: 'Online Registrations',
        description: 'Step-by-step computer support for memberships, exams, events, and digital portals.',
        icon: 'ClipboardCheck',
        whatsappMessage: 'Hello Chapel Hill! I need help completing an online registration.',
      },
      {
        id: 'form-filling',
        name: 'General Online Form-Filling Assistance',
        description: 'Accurate keyboard entry, validation checks, and confirmation printing for any web form.',
        icon: 'FormInput',
        whatsappMessage: 'Hello Chapel Hill! I need assistance filling out an online form.',
      },
    ],
  },
  {
    id: 'creative-design',
    number: '04',
    title: 'Graphic Design & Creative Services',
    subtitle: 'Editorial branding, print-ready marketing collateral, and contemporary visual identity.',
    defaultWhatsappMessage: BUSINESS_CONFIG.whatsappPresets.creative,
    items: [
      {
        id: 'graphic-design',
        name: 'Graphic Design',
        description: 'Custom visual compositions tailored for businesses, events, and digital communication.',
        icon: 'PenTool',
        whatsappMessage: 'Hello Chapel Hill! I would like to inquire about custom graphic design.',
      },
      {
        id: 'business-card-design',
        name: 'Business Card Design',
        description: 'Clean, memorable print-ready business card layouts that represent your work well.',
        icon: 'CreditCard',
        whatsappMessage: 'Hello Chapel Hill! I would like to order a business card design.',
      },
      {
        id: 'poster-design',
        name: 'Poster Design',
        description: 'Bold, structured posters designed for events, launches, notices, and promotions.',
        icon: 'Image',
        whatsappMessage: 'Hello Chapel Hill! I need a poster design.',
      },
      {
        id: 'flyer-design',
        name: 'Flyer Design',
        description: 'Clear, persuasive flyers built for both physical handouts and social sharing.',
        icon: 'FileImage',
        whatsappMessage: 'Hello Chapel Hill! I need a flyer design.',
      },
      {
        id: 'branding-identity',
        name: 'Branding and Visual Identity',
        description: 'Cohesive colour, typography, and layout systems to give your venture a distinct look.',
        icon: 'Sparkles',
        whatsappMessage: 'Hello Chapel Hill! I am interested in branding and visual identity services.',
      },
      {
        id: 'basic-logo-design',
        name: 'Basic Logo Design',
        description: 'Clean, recognizable starter logos crafted for new businesses, creators, and teams.',
        icon: 'Shapes',
        whatsappMessage: 'Hello Chapel Hill! I would like to inquire about basic logo design.',
      },
      {
        id: 'digital-promo-materials',
        name: 'Digital Promotional Materials',
        description: 'Banners, WhatsApp status flyers, and digital announcements ready to publish.',
        icon: 'Megaphone',
        whatsappMessage: 'Hello Chapel Hill! I need digital promotional materials designed.',
      },
    ],
  },
  {
    id: 'technical-support',
    number: '05',
    title: 'Technical Support & Digital Assistance',
    subtitle: 'Practical hands-on computer help, software setup, and everyday digital confidence.',
    disclaimer:
      'Support Note: Troubleshooting and account recovery outcomes depend on device condition and third-party provider verification policies.',
    defaultWhatsappMessage: 'Hello Chapel Hill! I would like to inquire about technical support and digital assistance.',
    items: [
      {
        id: 'software-installation',
        name: 'Software Installation',
        description: 'Installing essential everyday productivity tools, drivers, and licensed utilities.',
        icon: 'DownloadCloud',
        whatsappMessage: 'Hello Chapel Hill! I need help with software installation.',
      },
      {
        id: 'computer-troubleshooting',
        name: 'Computer Troubleshooting',
        description: 'Diagnosing everyday software glitches, system slowdowns, and peripheral issues.',
        icon: 'Wrench',
        whatsappMessage: 'Hello Chapel Hill! I would like computer troubleshooting assistance.',
      },
      {
        id: 'basic-computer-training',
        name: 'Basic Computer Training',
        description: 'Patient, practical guidance on typing, office tools, browsing, and everyday computer skills.',
        icon: 'Compass',
        whatsappMessage: 'Hello Chapel Hill! I would like to inquire about basic computer training.',
      },
      {
        id: 'digital-file-management',
        name: 'Digital File Management',
        description: 'Organizing folders, transferring files safely across USB drives, and backing up documents.',
        icon: 'FolderSync',
        whatsappMessage: 'Hello Chapel Hill! I need help with digital file management.',
      },
      {
        id: 'email-configuration',
        name: 'Email Configuration',
        description: 'Configuring work or personal email clients, signatures, and device sync settings.',
        icon: 'Settings',
        whatsappMessage: 'Hello Chapel Hill! I need help configuring my email.',
      },
      {
        id: 'tech-account-recovery',
        name: 'Email and Account Recovery Assistance',
        description: 'Guided recovery support using your official phone, backup email, and security steps.',
        icon: 'ShieldCheck',
        whatsappMessage: 'Hello Chapel Hill! I need guidance with email or account recovery.',
      },
      {
        id: 'online-shopping-assistance',
        name: 'Online Shopping Assistance',
        description: 'Helping you navigate trusted online storefronts, order forms, and delivery checkouts.',
        icon: 'ShoppingBag',
        whatsappMessage: 'Hello Chapel Hill! I would like assistance with online shopping.',
      },
    ],
  },
];

export const GAMING_EXPERIENCES: GamingExperience[] = [
  {
    id: 'ps5',
    name: 'PlayStation 5',
    badgeLabel: 'Next-Gen Console',
    tagline: 'FC25 (KES 50) · FC26 (KES 60) · FC27 (KES 70)',
    description:
      'Experience next-generation PlayStation 5 football matches on FC25, FC26, and FC27 plus exciting multiplayer entertainment.',
    highlights: ['FC25 · KES 50/game', 'FC26 · KES 60/game', 'FC27 · KES 70/game'],
    image: BUSINESS_CONFIG.assets.ps5DualSense,
    imageAlt: 'Two PlayStation 5 DualSense controllers illuminated inside the dark lounge',
    whatsappMessage: BUSINESS_CONFIG.whatsappPresets.ps5,
  },
  {
    id: 'gta-v',
    name: 'Grand Theft Auto V',
    badgeLabel: 'Mission-Based Action',
    tagline: '½ Hour (KES 200) · 1 Hour (KES 400)',
    description:
      'Explore Los Santos, take on exciting mission-based campaigns, and experience the open-world freedom of GTA V at our gaming lounge.',
    highlights: ['½ Hour · KES 200', '1 Hour · KES 400', 'Story & Free Roam'],
    image: BUSINESS_CONFIG.assets.gtaVTrio,
    imageAlt: 'Grand Theft Auto V trio artwork featuring Franklin, Michael, and Trevor',
    whatsappMessage: BUSINESS_CONFIG.whatsappPresets.gta,
  },
  {
    id: 'call-of-duty',
    name: 'Call of Duty',
    badgeLabel: 'Mission & Multiplayer',
    tagline: '½ Hour (KES 200) · 1 Hour (KES 400)',
    description:
      'Get into tactical squad battles, intense mission-based campaigns, and competitive Modern Warfare multiplayer sessions.',
    highlights: ['½ Hour · KES 200', '1 Hour · KES 400', 'Multiplayer & Missions'],
    image: BUSINESS_CONFIG.assets.codModernWarfare,
    imageAlt: 'Call of Duty Modern Warfare promotional key art featuring Captain Price',
    whatsappMessage: BUSINESS_CONFIG.whatsappPresets.cod,
  },
  {
    id: 'driving-simulation',
    name: 'Car Driving Simulation',
    badgeLabel: 'WRC 10 & Gran Turismo 7',
    tagline: '½ Hour (KES 200) · 1 Hour (KES 400)',
    description:
      'Experience realistic force-feedback steering and pedal racing across WRC 10 rally stages and Gran Turismo 7 circuits.',
    highlights: ['WRC 10 · KES 200 / 400', 'Gran Turismo 7 · KES 200 / 400', 'Wheel & Pedals Rig'],
    image: BUSINESS_CONFIG.assets.drivingRig,
    imageAlt: 'Racing steering wheel, foot pedals, and widescreen highway simulation rig illuminated in blue',
    whatsappMessage: BUSINESS_CONFIG.whatsappPresets.driving,
  },
  {
    id: 'virtual-reality',
    name: 'Virtual Reality',
    badgeLabel: 'Immersive VR',
    tagline: '1 Hour (KES 500) · Interactive 360° Worlds',
    description:
      'Step beyond the screen and explore immersive virtual environments through interactive VR experiences.',
    highlights: ['1 Hour · KES 500', 'Motion Controllers', 'Guided First-Time Setup'],
    image: BUSINESS_CONFIG.assets.vrExperience,
    imageAlt: 'Player wearing a VR headset and holding motion controllers in an immersive virtual experience',
    whatsappMessage: BUSINESS_CONFIG.whatsappPresets.vr,
  },
];

export const SOCIAL_GAMING_OFFERINGS = [
  {
    title: 'Multiplayer Gaming Sessions',
    description: 'Face off with friends side-by-side across console sports, shooters, and co-op titles.',
  },
  {
    title: 'Gaming Competitions',
    description: 'Friendly head-to-head brackets and weekend bragging-rights matchups in Katani.',
  },
  {
    title: 'Gaming Tournaments',
    description: 'Organized community tournaments across popular titles when scheduled.',
  },
  {
    title: 'Hourly Gaming Packages',
    description: 'Flexible single-hour or multi-hour blocks tailored to how long you want to play.',
  },
  {
    title: 'Group Gaming Sessions',
    description: 'Dedicated group setups for birthday meetups, campus friends, and team hangouts.',
  },
  {
    title: 'Gaming Challenges',
    description: 'Time-trial laps, match streaks, and friendly challenge sessions.',
  },
  {
    title: 'Custom Gaming Packages',
    description: 'Mix console, VR, and driving sessions into a custom schedule via WhatsApp.',
  },
];

// Verified gaming & simulator rates
export const EDITABLE_GAMING_PACKAGES: GamingPackage[] = [
  {
    id: 'pkg-fc-matches',
    name: 'EA Sports FC Match Play',
    experience: 'FC25 (KES 50) · FC26 (KES 60) · FC27 (KES 70)',
    duration: 'Per Game',
    priceKsh: 'KES 50 / 60 / 70',
    participants: '1–2 Players',
    description: 'Head-to-head or solo PS5 football matches on FC25 (KES 50), FC26 (KES 60), and FC27 (KES 70) per game.',
  },
  {
    id: 'pkg-mission-games',
    name: 'Mission Games · Timed Play',
    experience: 'GTA V & Call of Duty',
    duration: '½ Hour / 1 Hour',
    priceKsh: 'KES 200 / KES 400',
    participants: '1+ Players',
    description: 'Story campaigns, heists, or multiplayer battles on GTA V and Call of Duty — KES 200 for ½ hour or KES 400 for 1 hour.',
  },
  {
    id: 'pkg-driving-sim',
    name: 'Car Driving Simulations',
    experience: 'WRC 10 & Gran Turismo 7',
    duration: '½ Hour / 1 Hour',
    priceKsh: 'KES 200 / KES 400',
    participants: '1 Player Rig',
    description: 'Steering wheel & pedal racing on WRC 10 or Gran Turismo 7 — KES 200 for ½ hour or KES 400 for 1 hour.',
  },
  {
    id: 'pkg-vr-hour',
    name: 'Virtual Reality (VR)',
    experience: 'Immersive 360° Headset & Controllers',
    duration: '1 Hour',
    priceKsh: 'KES 500',
    participants: '1 Player',
    description: 'Full 1-hour interactive Virtual Reality session with motion controllers and guided setup.',
  },
];

// Active Katani & Machakos lounge competitions and community challenges
export const EDITABLE_TOURNAMENTS: TournamentEvent[] = [
  {
    id: 'fc26-katani-cup',
    eventName: 'FC26 Katani Weekend Cup',
    game: 'PlayStation 5 · EA Sports FC26',
    dateLabel: 'Every Saturday',
    scheduleWindow: '2:00 PM – 6:30 PM',
    entryFeeKsh: 'KES 200 Entry',
    format: '1v1 Knockout · 6-Min Halves',
    prizeSummary: 'Winner Lounge Pass + Cash Pot Share',
    registrationInfo: 'Check in at Tani Park Shop No. 1 by 1:45 PM',
    participationDetails: 'DualSense controllers provided · Walk-in or online sign-up',
    spotsTotal: 16,
  },
  {
    id: 'wrc10-gt7-time-trial',
    eventName: 'WRC 10 & GT7 Lap Attack',
    game: 'Car Driving Simulation Rig',
    dateLabel: 'Fri – Sun Weekly',
    scheduleWindow: 'During Lounge Hours',
    entryFeeKsh: 'KES 200 / ½ Hr',
    format: 'Fastest Clean Flying Lap (Wheel & Pedals)',
    prizeSummary: 'Top-3 Time Bonus + Leaderboard Crown',
    registrationInfo: 'Staff verifies & logs official lap times on site',
    participationDetails: 'WRC 10 Safari Stage & GT7 Tsukuba Circuit',
    spotsTotal: 20,
  },
  {
    id: 'cod-katani-duo-clash',
    eventName: 'Call of Duty 2v2 Tactical Clash',
    game: 'Call of Duty: Modern Warfare',
    dateLabel: 'Last Saturday Monthly',
    scheduleWindow: '3:00 PM – 7:00 PM',
    entryFeeKsh: 'KES 400 / Duo',
    format: 'Best-of-3 Gunfight & Tactical Rounds',
    prizeSummary: 'Duo Prize + Cold Soda & Ice-Cream Treats',
    registrationInfo: 'Register solo or with a partner before bracket lock',
    participationDetails: '12 Duo Slots · Balanced station rules',
    spotsTotal: 12,
  },
];

export const TOURNAMENT_LEADERBOARD: LeaderboardEntry[] = [
  // FC25 / FC26 Standings
  {
    id: 'lb-fc-1',
    division: 'FC25 / FC26',
    rank: 1,
    gamertag: 'Ktn_Striker9',
    playerName: 'Brian Njoroge',
    area: 'Tani Park, Katani',
    statPrimary: '14W – 2L',
    statSecondary: '+24 GD',
    highlightNote: '2x Saturday FC26 Cup Winner',
  },
  {
    id: 'lb-fc-2',
    division: 'FC25 / FC26',
    rank: 2,
    gamertag: 'Mks_Tactician',
    playerName: 'Caleb Mutiso',
    area: 'Machakos',
    statPrimary: '11W – 3L',
    statSecondary: '+17 GD',
    highlightNote: 'Semi-Finalist · Clean Sheet Streak',
  },
  {
    id: 'lb-fc-3',
    division: 'FC25 / FC26',
    rank: 3,
    gamertag: 'KataniFC_Jay',
    playerName: 'Jason Kariuki',
    area: 'Katani Junction',
    statPrimary: '9W – 4L',
    statSecondary: '+11 GD',
    highlightNote: 'Top Scorer · 31 Goals',
  },
  {
    id: 'lb-fc-4',
    division: 'FC25 / FC26',
    rank: 4,
    gamertag: 'Syokimau_XI',
    playerName: 'Peter Musyoka',
    area: 'Syokimau – Katani',
    statPrimary: '7W – 3L',
    statSecondary: '+8 GD',
    highlightNote: 'Weekend Qualifier Champion',
  },
  // WRC 10 & GT7 Lap Times
  {
    id: 'lb-sim-1',
    division: 'WRC 10 & GT7',
    rank: 1,
    gamertag: 'ApexKioko',
    playerName: 'Dennis Kioko',
    area: 'Katani Junction',
    statPrimary: '01:02.418',
    statSecondary: 'GT7 · Clean Lap',
    highlightNote: 'Force-Feedback Rig Track Record',
  },
  {
    id: 'lb-sim-2',
    division: 'WRC 10 & GT7',
    rank: 2,
    gamertag: 'RallyKamba',
    playerName: 'Victor Mwendwa',
    area: 'Katani',
    statPrimary: '02:48.905',
    statSecondary: 'WRC 10 · Gravel',
    highlightNote: 'Zero-Penalty Stage Run',
  },
  {
    id: 'lb-sim-3',
    division: 'WRC 10 & GT7',
    rank: 3,
    gamertag: 'Drift_Nairobi',
    playerName: 'Allan Ochieng',
    area: 'Mlolongo – Katani',
    statPrimary: '01:03.740',
    statSecondary: 'GT7 · Clean Lap',
    highlightNote: 'Consistent Sector 2 Leader',
  },
  // Call of Duty Standings
  {
    id: 'lb-cod-1',
    division: 'Call of Duty',
    rank: 1,
    gamertag: 'GhostKatani',
    playerName: 'Ian Mwangi',
    area: 'Katani, Machakos',
    statPrimary: '1,920 pts',
    statSecondary: '2.45 K/D',
    highlightNote: 'Monthly 2v2 Co-Champion',
  },
  {
    id: 'lb-cod-2',
    division: 'Call of Duty',
    rank: 2,
    gamertag: 'Bravo_Tani',
    playerName: 'Collins Wambua',
    area: 'Tani Park',
    statPrimary: '1,685 pts',
    statSecondary: '2.10 K/D',
    highlightNote: 'Objective MVP · 14 Captures',
  },
  {
    id: 'lb-cod-3',
    division: 'Call of Duty',
    rank: 3,
    gamertag: 'Price_254',
    playerName: 'Eric Karanja',
    area: 'Katani Road',
    statPrimary: '1,490 pts',
    statSecondary: '1.88 K/D',
    highlightNote: '18-Kill Gunfight Streak',
  },
];

export const CYBER_PRICING_CONFIG: PricingEntry[] = [
  { id: 'pr-browse', service: 'Internet Browsing', unit: 'Per Minute', priceKsh: 'KES 2' },
  { id: 'pr-print-bw', service: 'Print — Black & White', unit: 'Per Page', priceKsh: 'KES 10' },
  { id: 'pr-print-col', service: 'Print — Colored', unit: 'Per Page', priceKsh: 'KES 20' },
  { id: 'pr-copy-bw', service: 'Photocopy — Black & White', unit: 'Per Page', priceKsh: 'KES 10' },
  { id: 'pr-copy-col', service: 'Photocopy — Colored', unit: 'Per Page', priceKsh: 'KES 20' },
  { id: 'pr-scan', service: 'Document Scanning', unit: 'Per Page', priceKsh: 'KES 20' },
  { id: 'pr-typeset', service: 'Type Setting', unit: 'Per Page', priceKsh: 'KES 30' },
  { id: 'pr-binding', service: 'Document Binding', unit: 'Per Document', priceKsh: 'KES 100' },
  { id: 'pr-lam-id', service: 'Lamination — ID Card', unit: 'Per ID Card', priceKsh: 'KES 50' },
  { id: 'pr-lam-a4', service: 'Lamination — A4 Page', unit: 'Per A4 Page', priceKsh: 'KES 100' },
  { id: 'pr-passport-photo', service: 'Passport Photo', unit: 'Per Photo', priceKsh: 'KES 50' },
  { id: 'pr-cv-basic', service: 'CV Creation — Basic', unit: 'Per CV', priceKsh: 'KES 100' },
  { id: 'pr-cv-std', service: 'CV Creation — Standard', unit: 'Per CV', priceKsh: 'KES 150' },
  { id: 'pr-ecitizen', service: 'eCitizen Services', unit: 'Depending on Service', priceKsh: 'KES 200 – 500' },
  { id: 'pr-school', service: 'School Applications', unit: 'Per Application', priceKsh: 'KES 600' },
  { id: 'pr-stationery', service: 'Stationery (Pens & Pencils)', unit: 'Per Item', priceKsh: 'KES 10 – 30' },
  { id: 'pr-design', service: 'Graphic Design & Branding', unit: 'Per Project', priceKsh: 'Custom Quote' },
];

export const GAMING_PRICING_CONFIG: PricingEntry[] = [
  { id: 'gp-fc25', service: 'FC25', unit: 'Per Game', priceKsh: 'KES 50' },
  { id: 'gp-fc26', service: 'FC26', unit: 'Per Game', priceKsh: 'KES 60' },
  { id: 'gp-fc27', service: 'FC27', unit: 'Per Game', priceKsh: 'KES 70' },
  { id: 'gp-mission-half', service: 'Mission Games (GTA V & Call of Duty)', unit: '½ Hour (30 Mins)', priceKsh: 'KES 200' },
  { id: 'gp-mission-hour', service: 'Mission Games (GTA V & Call of Duty)', unit: '1 Hour', priceKsh: 'KES 400' },
  { id: 'gp-wrc-half', service: 'Car Driving Sim · WRC 10', unit: '½ Hour (30 Mins)', priceKsh: 'KES 200' },
  { id: 'gp-wrc-hour', service: 'Car Driving Sim · WRC 10', unit: '1 Hour', priceKsh: 'KES 400' },
  { id: 'gp-gt7-half', service: 'Car Driving Sim · Gran Turismo 7', unit: '½ Hour (30 Mins)', priceKsh: 'KES 200' },
  { id: 'gp-gt7-hour', service: 'Car Driving Sim · Gran Turismo 7', unit: '1 Hour', priceKsh: 'KES 400' },
  { id: 'gp-vr', service: 'Virtual Reality (VR)', unit: '1 Hour', priceKsh: 'KES 500' },
  { id: 'gp-gta6', service: 'Grand Theft Auto VI (GTA VI)', unit: 'Upcoming Release', priceKsh: 'Coming Soon' },
];

export const REFRESHMENTS_PRICING_CONFIG: PricingEntry[] = [
  { id: 'rf-soda', service: 'Soda', unit: 'Chilled Bottle', priceKsh: 'KES 60 – 80' },
  { id: 'rf-icecream', service: 'Ice-cream', unit: 'Per Serving', priceKsh: 'KES 100' },
  { id: 'rf-icepop', service: 'Ice Pop', unit: 'Per Piece', priceKsh: 'KES 20' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-desk-noir',
    src: BUSINESS_CONFIG.assets.heroDesk,
    alt: 'Minimalist monochrome cyber workstation with ultrawide monitor, speakers, and controller',
    title: 'Architectural Workstation Setup',
    caption: 'Precision dark-mode workstation with ultrawide display, studio monitors, and controller.',
    category: 'Cyber Café',
  },
  {
    id: 'gal-ps5-dualsense',
    src: BUSINESS_CONFIG.assets.ps5DualSense,
    alt: 'Two PlayStation 5 DualSense wireless controllers glowing in dark room',
    title: 'PlayStation 5 DualSense Controllers',
    caption: 'Ready for solo campaigns and local two-player PS5 battles.',
    category: 'PS5 Gaming',
  },
  {
    id: 'gal-vr-racing',
    src: BUSINESS_CONFIG.assets.vrExperience,
    alt: 'Gamer experiencing Virtual Reality headset with dual motion controllers',
    title: 'Virtual Reality Immersion',
    caption: 'Step beyond the screen into interactive 360-degree VR and racing environments.',
    category: 'Virtual Reality',
  },
  {
    id: 'gal-driving-rig',
    src: BUSINESS_CONFIG.assets.drivingRig,
    alt: 'Logitech force-feedback steering wheel, pedals, and illuminated PC rig for driving simulation',
    title: 'Car Driving Simulation Rig',
    caption: 'Wheel, pedals, and wide monitor setup for immersive highway and track driving simulation.',
    category: 'Driving Simulation',
  },
  {
    id: 'gal-rog-rig',
    src: BUSINESS_CONFIG.assets.rogWorkstation,
    alt: 'High-FPS curved gaming display and illuminated desktop rig',
    title: 'High-FPS Desktop Gaming Station',
    caption: 'Curved display and performance desktop station engineered for smooth gameplay.',
    category: 'Gaming Stations',
  },
  {
    id: 'gal-large-printer',
    src: BUSINESS_CONFIG.assets.largeFormatPrinter,
    alt: 'Large-format commercial roll printer producing vivid full-colour graphics',
    title: 'Large-Format Print Production',
    caption: 'Commercial-grade colour output for banners, posters, and promotional graphics.',
    category: 'Creative Services',
  },
  {
    id: 'gal-cyber-booth',
    src: BUSINESS_CONFIG.assets.cyberBooth,
    alt: 'Clean illuminated desk booth with ergonomic chair, monitor, and keyboard',
    title: 'Dedicated Digital Booth',
    caption: 'Comfortable individual booth built for focused work, study, and gaming.',
    category: 'Cyber Café',
  },
  {
    id: 'gal-hands-controller',
    src: BUSINESS_CONFIG.assets.controllerHands,
    alt: 'Close-up of player hands gripping illuminated PlayStation controller',
    title: 'Console Gameplay Focus',
    caption: 'Tactile controller response during late-evening console sessions.',
    category: 'PS5 Gaming',
  },
  {
    id: 'gal-print-brochures',
    src: BUSINESS_CONFIG.assets.printBrochures,
    alt: 'Stacks of glossy printed brochures and marketing flyers',
    title: 'Printed Flyers & Marketing Collateral',
    caption: 'Crisp full-colour flyers, brochures, and promotional print finishes.',
    category: 'Creative Services',
  },
  {
    id: 'gal-inkjet-head',
    src: BUSINESS_CONFIG.assets.inkjetPrinthead,
    alt: 'Close-up of multi-channel colour printhead delivering vibrant ink gradients',
    title: 'Precision Colour Printing',
    caption: 'Detailed CMYK colour reproduction for documents, posters, and artwork.',
    category: 'Creative Services',
  },
  {
    id: 'gal-xbox-pair',
    src: BUSINESS_CONFIG.assets.xboxControllers,
    alt: 'Pair of red and white wireless Xbox controllers ready for multiplayer',
    title: 'Multiplayer Wireless Controllers',
    caption: 'Dual wireless controllers prepared for co-op and head-to-head sessions.',
    category: 'Gaming Stations',
  },
  {
    id: 'gal-gta-v-trio',
    src: BUSINESS_CONFIG.assets.gtaVTrio,
    alt: 'Grand Theft Auto V cover artwork featuring Franklin, Michael, and Trevor',
    title: 'Grand Theft Auto V',
    caption: 'Play GTA V open-world story and free-roam sessions at the Chapel Hill gaming lounge.',
    category: 'Gaming Stations',
  },
  {
    id: 'gal-gta-sunset',
    src: BUSINESS_CONFIG.assets.gtaPoster,
    alt: 'Grand Theft Auto VI sunset poster artwork — Coming Soon',
    title: 'GTA VI — Coming Soon to Chapel Hill',
    caption: 'Stay tuned for GTA VI arrival updates at Chapel Hill Art Cyber Cafe & Gaming.',
    category: 'Gaming Stations',
  },
  {
    id: 'gal-console-flatlay',
    src: BUSINESS_CONFIG.assets.consoleArchive,
    alt: 'Collection of classic and modern gaming consoles, cartridges, and gamepads',
    title: 'Gaming Culture & Hardware Heritage',
    caption: 'Celebrating console generations from classic cartridges to modern controllers.',
    category: 'Gaming Stations',
  },
  {
    id: 'gal-cod-mw',
    src: BUSINESS_CONFIG.assets.codModernWarfare,
    alt: 'Call of Duty Modern Warfare key art featuring Captain Price in tactical gear',
    title: 'Call of Duty: Modern Warfare',
    caption: 'Tactical multiplayer and campaign missions available in our Katani gaming lounge.',
    category: 'Gaming Stations',
  },
  {
    id: 'gal-ace-editorial',
    src: BUSINESS_CONFIG.assets.editorialCards,
    alt: 'Matte black Ace playing cards fanned on dark studio backdrop',
    title: 'Obsidian Editorial Card Study',
    caption: 'High-contrast dark studio composition reflecting our brand identity.',
    category: 'Business Environment',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-ps5-controllers',
    category: 'PS5 & Gaming',
    question: 'Do I need to bring my own PS5 controller, and how are multiplayer controllers booked?',
    answer:
      'DualSense wireless controllers are provided at every PlayStation 5 station for solo and two-player sessions. For multiplayer matchups, duo passes, or larger group bookings needing additional controllers, send us a quick WhatsApp message ahead of your visit so we can reserve your setup and controllers together.',
    whatsappPreset:
      'Hello Chapel Hill! I would like to book a PS5 session and check DualSense controller availability for multiplayer.',
  },
  {
    id: 'faq-ps5-advance-booking',
    category: 'PS5 & Gaming',
    question: 'Can I reserve a PS5, GTA V, Call of Duty, or VR slot before arriving?',
    answer:
      'Yes. Walk-ins are always welcome during operating hours (Mon–Sat 8:00 AM–8:00 PM and Sunday 2:00 PM–8:00 PM), and you can also request your preferred game experience, duration, and player count in advance on WhatsApp or through the booking form on our All Services page.',
    whatsappPreset: BUSINESS_CONFIG.whatsappPresets.ps5,
  },
  {
    id: 'faq-print-formats',
    category: 'Printing & Formats',
    question: 'Which file formats do you accept for black-and-white and colour printing?',
    answer:
      'We print directly from PDF (recommended to keep fonts and margins locked), Microsoft Word (.doc, .docx), PowerPoint (.ppt, .pptx), Excel (.xls, .xlsx), and standard image formats (.jpg, .jpeg, .png). If your file needs formatting cleanup or PDF-to-Word conversion before printing, our team handles that on-site as well.',
    whatsappPreset: BUSINESS_CONFIG.whatsappPresets.printing,
  },
  {
    id: 'faq-print-delivery',
    category: 'Printing & Formats',
    question: 'How should I bring my documents for printing, scanning, or binding?',
    answer:
      'You can bring files on a USB flash drive, forward them to our counter WhatsApp upon arrival, or log into your cloud drive/email from one of our cyber workstations. We also offer spiral binding, thermal lamination, photocopying, and passport photo sizing under the same roof.',
    whatsappPreset: BUSINESS_CONFIG.whatsappPresets.printing,
  },
  {
    id: 'faq-cyber-requirements',
    category: 'Cyber & Portals',
    question: 'What should I bring for eCitizen, KRA, HELB, SHA, or school and job applications?',
    answer:
      'Please bring your National ID (or required identification details), relevant academic or supporting documents for scanning/uploading, an active phone number for SMS verification codes (OTP), and your portal login details. As an independent private cyber café, we guide you through form navigation under your supervision and never store your personal passwords or confidential files after your session.',
    whatsappPreset:
      'Hello Chapel Hill! I would like to ask what documents I need to bring for an online portal application.',
  },
  {
    id: 'faq-cyber-cv-design',
    category: 'Cyber & Portals',
    question: 'Can you help type a new CV, format reports, or design promotional flyers?',
    answer:
      'Yes. Beyond everyday browsing and portal submissions, we prepare structured CVs and résumés, format academic or business documents, build PowerPoint presentations, and design print-ready posters, flyers, business cards, and starter logos in our creative studio.',
    whatsappPreset: BUSINESS_CONFIG.whatsappPresets.creative,
  },
];

export const CUSTOMER_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-katani-ecitizen',
    name: 'Kelvin Mutua',
    location: 'Katani, Machakos',
    service: 'eCitizen & Printing Services',
    category: 'Cyber & Print',
    rating: 5,
    quote:
      'Used to travel all the way out of Katani for eCitizen renewals and clean colour prints. At Chapel Hill at Tani Park everything was handled smoothly while I watched, and my documents were printed sharp at KES 10 and KES 20 per page.',
  },
  {
    id: 'test-katani-ps5-fc',
    name: 'Brian Njoroge',
    location: 'Tani Park Area, Katani',
    service: 'PlayStation 5 · FC25 & FC26',
    category: 'Gaming & Simulators',
    rating: 5,
    quote:
      'Hands down the cleanest gaming spot along Katani Road. Responsiveness on the DualSense controllers is top tier, the screens are bright, and weekend FC25 and FC26 matches with friends are always well organized.',
  },
  {
    id: 'test-machakos-school',
    name: 'Grace Mumbua',
    location: 'Machakos Town',
    service: 'School Application & Type Setting',
    category: 'Cyber & Print',
    rating: 5,
    quote:
      'The team patiently guided me through my younger sister’s college portal upload, scanned every certificate clearly, and helped format all her forms cleanly in one visit without rushing.',
  },
  {
    id: 'test-katani-driving-sim',
    name: 'Dennis Kioko',
    location: 'Katani Junction, Machakos',
    service: 'WRC 10 & Gran Turismo 7',
    category: 'Gaming & Simulators',
    rating: 5,
    quote:
      'Booking an hour on the steering wheel and pedals rig for WRC 10 and Gran Turismo 7 feels like stepping into a pro lounge. Having cold soda and ice-cream right on site makes afternoon sessions unbeatable.',
  },
  {
    id: 'test-machakos-creative',
    name: 'Mercy Wambui',
    location: 'Syokimau – Katani',
    service: 'Business Cards & Promotional Flyers',
    category: 'Creative Studio',
    rating: 5,
    quote:
      'They designed my shop flyers and colour price sheets in-house and printed them the same afternoon. Clean typography, zero pixelation, and fair transparent rates.',
  },
  {
    id: 'test-katani-cod-gta',
    name: 'Ian Mwangi',
    location: 'Katani, Machakos',
    service: 'Call of Duty & GTA V Sessions',
    category: 'Gaming & Simulators',
    rating: 5,
    quote:
      'Whether I drop in for a quick 30-minute Call of Duty run or an hour on GTA V, the setup feels genuinely high-end and exclusive. Definitely my regular spot in Katani.',
  },
];

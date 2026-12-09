import { IMAGE_ASSETS, type ImageAsset } from './imageAssets';

export interface NavItem {
  label: string;
  href: string;
}

export type ProjectCategory =
  | 'All'
  | 'Residential Architecture'
  | 'Living Spaces'
  | 'Bedroom Interiors'
  | 'Modular Kitchens'
  | 'Commercial Interiors'
  | 'Contemporary Spaces';

export interface ConceptualProject {
  id: string;
  code: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  locationContext: string;
  summary: string;
  spatialNotes: string;
  image: ImageAsset;
  layoutVariant: 'hero-split' | 'tall-offset' | 'wide-banner' | 'compact';
}

export interface ServiceItem {
  index: string;
  id: 'architecture' | 'interior' | 'turnkey';
  title: string;
  description: string;
  deliverables: string[];
  image: ImageAsset;
}

export type InspirationFilter =
  | 'ALL'
  | 'RESIDENTIAL'
  | 'LIVING SPACES'
  | 'BEDROOMS'
  | 'KITCHENS'
  | 'COMMERCIAL';

export interface InspirationItem {
  id: string;
  title: string;
  category: Exclude<InspirationFilter, 'ALL'>;
  image: ImageAsset;
  editorialSlot: 'medium-landscape' | 'large-portrait' | 'wide-landscape' | 'portrait' | 'wide-feature';
  materialNotes: string;
  spatialFocus: string;
}

export interface ApproachStage {
  number: string;
  title: string;
  description: string;
  detail: string;
  image: ImageAsset;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const STUDIO_INFO = {
  brand: 'Kadence Architecture & Interiors',
  shortBrand: 'Kadence',
  founder: 'Sathwika Gande',
  founderDesignation: 'Certified Architect & Founder',
  location: 'Hyderabad, Telangana, India',
  shortLocation: 'Hyderabad, India',
  phoneDisplay: '+91 92814 16613',
  phoneHref: 'tel:+919281416613',
  email: 'kadencearchitects@gmail.com',
  emailHref: 'mailto:kadencearchitects@gmail.com',
  instagramHandle: '@kadence.architects',
  instagramUrl: 'https://www.instagram.com/kadence.architects/',
  websiteUrl: 'https://kadencearchitects.com/',
  creditName: 'Anu Tech Soft',
  creditUrl: 'https://www.anutechsoft.com',
};

export const NAV_LINKS: NavItem[] = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'SERVICES', href: '#services' },
  { label: 'DESIGN APPROACH', href: '#approach' },
];

export const ABOUT_PILLARS: string[] = [
  'Residential architecture',
  'Residential interior design',
  'Commercial interior design',
  'Climate-first spatial planning',
  'Modular kitchen design',
  'Honest material curation',
  'Turnkey interior solutions',
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Residential Architecture',
  'Living Spaces',
  'Bedroom Interiors',
  'Modular Kitchens',
  'Commercial Interiors',
  'Contemporary Spaces',
];

export const CONCEPTUAL_PROJECTS: ConceptualProject[] = [
  {
    id: 'concept-villa-01',
    code: 'STUDY 01',
    title: 'Double-Height Staircase Villa Concept',
    category: 'Residential Architecture',
    locationContext: 'Conceptual Villa Study — Hyderabad Context',
    summary:
      'Designed for urban plot orientations across Hyderabad, pairing vertical timber screens with double-height glazing that welcomes morning light while buffering western glare.',
    spatialNotes: 'Passive stack ventilation, deep shaded overhangs, and layered entry privacy.',
    image: IMAGE_ASSETS.projectVilla,
    layoutVariant: 'hero-split',
  },
  {
    id: 'concept-living-02',
    code: 'STUDY 02',
    title: 'Courtyard Living & Hearth Pavilion',
    category: 'Living Spaces',
    locationContext: 'Conceptual Residential Interior Study',
    summary:
      'A calm everyday living hall anchored by honed stone wall textures, custom wood panelling, and wide sliding glass connecting family seating to planted courtyards.',
    spatialNotes: 'Seamless indoor–outdoor flow calibrated for warm Deccan evenings.',
    image: IMAGE_ASSETS.projectLiving,
    layoutVariant: 'tall-offset',
  },
  {
    id: 'concept-bedroom-03',
    code: 'STUDY 03',
    title: 'Monochrome Garden Master Suite',
    category: 'Bedroom Interiors',
    locationContext: 'Conceptual Bedroom Interior Study',
    summary:
      'A restful master suite structured around quiet monochrome upholstery, recessed wardrobe joinery, and framed landscape views without visual clutter.',
    spatialNotes: 'Soft layered task and cove illumination with acoustic curtain pockets.',
    image: IMAGE_ASSETS.projectBedroom,
    layoutVariant: 'compact',
  },
  {
    id: 'concept-kitchen-04',
    code: 'STUDY 04',
    title: 'Stone Monolith Modular Kitchen',
    category: 'Modular Kitchens',
    locationContext: 'Conceptual Modular Kitchen Study',
    summary:
      'Ergonomic modular kitchen design combining a durable stone prep island, matte charcoal tall units, and an integrated breakfast ledge suited to contemporary Indian homes.',
    spatialNotes: 'Concealed appliance garages, wet-dry zoning, and easy-clean stone surfaces.',
    image: IMAGE_ASSETS.projectKitchen,
    layoutVariant: 'wide-banner',
  },
  {
    id: 'concept-commercial-05',
    code: 'STUDY 05',
    title: 'Linear Steel & Glass Workplace',
    category: 'Commercial Interiors',
    locationContext: 'Conceptual Commercial Interior Study',
    summary:
      'A disciplined studio and office environment structured with acoustic steel-and-glass partitions, slatted timber ceilings, and seamless flooring for collaborative clarity.',
    spatialNotes: 'Daylit circulation spine balancing open workstations with private meeting rooms.',
    image: IMAGE_ASSETS.projectCommercial,
    layoutVariant: 'compact',
  },
  {
    id: 'concept-pavilion-06',
    code: 'STUDY 06',
    title: 'Cantilevered Steel & Timber Residence',
    category: 'Contemporary Spaces',
    locationContext: 'Conceptual Contemporary Home Study',
    summary:
      'An understated two-storey composition hovering over warm timber cladding and landscaped terraces, balancing clean structural spans with intimate domestic warmth.',
    spatialNotes: 'Operable louvered upper facade filtering harsh afternoon sun.',
    image: IMAGE_ASSETS.projectContemporary,
    layoutVariant: 'tall-offset',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    id: 'architecture',
    title: 'ARCHITECTURE',
    description:
      'As residential architects in Hyderabad, we design independent homes, modern villas, and commercial envelopes shaped by site orientation, breeze paths, and honest structural proportion.',
    deliverables: [
      'Site orientation & passive cooling strategy for Hyderabad climates',
      'Custom independent residence & contemporary villa massing',
      'Working architectural drawings, elevations & spatial zoning',
    ],
    image: IMAGE_ASSETS.serviceArchitecture,
  },
  {
    index: '02',
    id: 'interior',
    title: 'INTERIOR DESIGN',
    description:
      'Working closely as home interior designers and commercial interior planners, we craft cohesive living rooms, calm bedrooms, bespoke modular kitchens, and purposeful workspaces.',
    deliverables: [
      'Residential interior design across living spaces, suites & wardrobes',
      'Ergonomic modular kitchen design tailored to Indian home routines',
      'Commercial interior design for offices, studios & client boutiques',
    ],
    image: IMAGE_ASSETS.serviceInterior,
  },
  {
    index: '03',
    id: 'turnkey',
    title: 'TURNKEY SOLUTIONS',
    description:
      'From detailed material schedules to site coordination guidance, our turnkey interior solutions carry approved design concepts cleanly through finishing without losing architectural intent.',
    deliverables: [
      'Unified design-to-execution drawings & BOQ clarity',
      'Natural stone, timber, hardware & lighting specification support',
      'Structured milestone coordination from concept sign-off to handover',
    ],
    image: IMAGE_ASSETS.serviceTurnkey,
  },
];

export const INSPIRATION_FILTERS: InspirationFilter[] = [
  'ALL',
  'RESIDENTIAL',
  'LIVING SPACES',
  'BEDROOMS',
  'KITCHENS',
  'COMMERCIAL',
];

export const INSPIRATION_ITEMS: InspirationItem[] = [
  {
    id: 'insp-01',
    title: 'Timber & Blackened-Steel Courtyard Volume',
    category: 'RESIDENTIAL',
    image: IMAGE_ASSETS.inspirationResidential,
    editorialSlot: 'medium-landscape',
    materialNotes: 'Standing-seam dark metal, slatted timber screens, double-height entry glass',
    spatialFocus: 'Choreographs street privacy on one side and garden openness on the other.',
  },
  {
    id: 'insp-02',
    title: 'Vaulted Timber & Arched Glazing Lounge',
    category: 'LIVING SPACES',
    image: IMAGE_ASSETS.inspirationLivingPortrait,
    editorialSlot: 'large-portrait',
    materialNotes: 'Exposed timber ceiling beams, slim steel mullions, limewashed masonry',
    spatialFocus: 'Heightened ceiling volume drawing framed greenery deep into the family lounge.',
  },
  {
    id: 'insp-03',
    title: 'Clerestory Volume Living Sanctuary',
    category: 'LIVING SPACES',
    image: IMAGE_ASSETS.inspirationLivingWide,
    editorialSlot: 'wide-landscape',
    materialNotes: 'Tactile monochrome textiles, warm oak joinery, horizontal clerestory glazing',
    spatialFocus: 'Captures diffuse north light across wall planes while maintaining thermal calm.',
  },
  {
    id: 'insp-04',
    title: 'Honed Waterfall Island & Oak Pantry',
    category: 'KITCHENS',
    image: IMAGE_ASSETS.inspirationKitchen,
    editorialSlot: 'medium-landscape',
    materialNotes: 'Honed quartz waterfall island, handleless oak veneers, matte black task lighting',
    spatialFocus: 'Clear prep ergonomics and concealed storage behind quiet architectural fronts.',
  },
  {
    id: 'insp-05',
    title: 'Corner-Glazed Minimalist Retreat',
    category: 'BEDROOMS',
    image: IMAGE_ASSETS.inspirationBedroom,
    editorialSlot: 'portrait',
    materialNotes: 'Corner blackened-steel window bay, warm timber floor, soft acoustic textiles',
    spatialFocus: 'Uninterrupted tree-canopy views anchored by low-slung, restorative proportions.',
  },
  {
    id: 'insp-06',
    title: 'Monochrome Studio Commons & Cafe',
    category: 'COMMERCIAL',
    image: IMAGE_ASSETS.inspirationCommercial,
    editorialSlot: 'wide-feature',
    materialNotes: 'Matte charcoal millwork, solid timber communal table, honed concrete floor',
    spatialFocus: 'Adaptable commercial workplace anchor designed for quiet work and conversation.',
  },
];

export const APPROACH_STAGES: ApproachStage[] = [
  {
    number: '01',
    title: 'DISCOVER',
    description:
      'Every project begins by listening carefully to how you live, work, and use your site.',
    detail:
      'We evaluate plot dimensions, sun path, cross-ventilation, apartment floor plans, functional priorities, and realistic budget parameters in Hyderabad.',
    image: IMAGE_ASSETS.approachDiscover,
  },
  {
    number: '02',
    title: 'CONCEPTUALISE',
    description:
      'Translating spatial needs into clear circulation, massing, and architectural mood.',
    detail:
      'We develop spatial zoning, furniture layouts, sightline studies, and restrained monochrome and natural material palettes built for lasting poise.',
    image: IMAGE_ASSETS.approachConceptualise,
  },
  {
    number: '03',
    title: 'REFINE',
    description:
      'Resolving junctions, millwork, lighting layers, and material specifications in detail.',
    detail:
      'Elevations, modular kitchen cabinetry, bathroom stonework, and electrical-lighting coordination are detailed rigorously before site execution begins.',
    image: IMAGE_ASSETS.approachRefine,
  },
  {
    number: '04',
    title: 'DELIVER',
    description:
      'Guiding the transition from technical drawings into a cohesive built environment.',
    detail:
      'Through structured documentation, material verification, and coordinated milestone reviews, we support disciplined steps toward completion.',
    image: IMAGE_ASSETS.approachDeliver,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Where is Kadence Architecture & Interiors located and what areas do you serve?',
    answer:
      'Kadence Architecture & Interiors is based in Hyderabad, Telangana, India. The studio works with homeowners, plot owners, and commercial clients across Hyderabad and neighbouring regions in Telangana.',
  },
  {
    question: 'What services do architects and interior designers at Kadence offer in Hyderabad?',
    answer:
      'We offer end-to-end contemporary architectural design, spatial planning, residential interior design, commercial interior design, custom modular kitchen design, material curation, and coordinated turnkey interior solutions.',
  },
  {
    question: 'Can Kadence design independent modern villas as well as apartment interiors?',
    answer:
      'Yes. Whether planning a ground-up contemporary house on an independent plot or designing interiors for an apartment or gated villa shell in Hyderabad, Certified Architect Sathwika Gande leads every layout and finish decision.',
  },
  {
    question: 'How does Kadence approach modular kitchen and bedroom interior design?',
    answer:
      'We plan modular kitchens and bedrooms around real Indian household routines — optimising prep triangles, wet-dry zoning, ventilation, concealed wardrobe volume, and durable easy-maintenance finishes.',
  },
  {
    question: 'Do you undertake commercial interior design projects in Hyderabad?',
    answer:
      'Yes. We design contemporary workplaces, studios, consultation suites, and hospitality interiors in Hyderabad with balanced attention to acoustics, daylighting, brand expression, and daily workflow.',
  },
  {
    question: 'What is included in your turnkey interior solutions?',
    answer:
      'Our turnkey interior solutions align design drawings, material and hardware specifications, contractor scheduling guidance, and milestone quality checks so site execution reflects the approved design intent.',
  },
  {
    question: 'Are the visuals shown on this website completed Kadence client projects?',
    answer:
      'No. Kadence is a newly established practice; all visuals in Projects and Design Inspiration are clearly marked as conceptual design references curating spatial direction, materiality, and lighting ideas rather than completed client work.',
  },
  {
    question: 'How do I start an architecture or interior consultation with Kadence?',
    answer:
      'Share your site location, property type, tentative timeline, and scope via our contact form, email kadencearchitects@gmail.com, or call +91 92814 16613 to schedule an initial design conversation.',
  },
];

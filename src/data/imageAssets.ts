export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
  category: string;
}

export const IMAGE_ASSETS = {
  // Section 01 — Hero
  heroResidence: {
    src: '/images/hero-modern-residence.webp',
    width: 1800,
    height: 1200,
    alt: 'Contemporary architecture and interior design reference in Hyderabad featuring an architectural steel-and-timber staircase, concrete wall panelling, and natural daylight',
    category: 'Hero Architecture',
  },
  // Section 02 — About
  introFacade: {
    src: '/images/intro-architectural-facade.webp',
    width: 1400,
    height: 2100,
    alt: 'Modern residential architecture elevation pairing perforated shading screens, plaster massing, and vertical timber louvers',
    category: 'About Architecture',
  },
  // Section 03 — Philosophy (3 independent depth layers)
  philosophyPavilion: {
    src: '/images/philosophy-daylight-pavilion.webp',
    width: 1600,
    height: 1088,
    alt: 'Contemporary open-plan living room framed by floor-to-ceiling black steel glazing and balanced natural daylight',
    category: 'Philosophy Layer',
  },
  philosophyGeometry: {
    src: '/images/philosophy-sculptural-geometry.webp',
    width: 1200,
    height: 1531,
    alt: 'Monochrome architectural composition exploring sculptural curved concrete planes, daylight, and shadow depth',
    category: 'Philosophy Layer',
  },
  philosophyConcrete: {
    src: '/images/philosophy-cantilever-concrete.webp',
    width: 1200,
    height: 1699,
    alt: 'Cantilevered contemporary concrete facade with deeply recessed window apertures for solar shading',
    category: 'Philosophy Layer',
  },
  // Section 04 — Projects (Conceptual Design Explorations — 6 unique assets)
  projectVilla: {
    src: '/images/project-residential-villa.webp',
    width: 1500,
    height: 1000,
    alt: 'Conceptual residential villa architecture in Hyderabad with double-height glazed staircase hall and vertical timber shading fins',
    category: 'Residential Architecture',
  },
  projectLiving: {
    src: '/images/project-living-pavilion.webp',
    width: 1500,
    height: 1022,
    alt: 'Conceptual contemporary living room interior design pairing textured stone surfaces, warm wood joinery, and courtyard light',
    category: 'Living Spaces',
  },
  projectBedroom: {
    src: '/images/gallery-bedroom-monochrome.webp',
    width: 1400,
    height: 933,
    alt: 'Conceptual master bedroom interior design with restrained monochrome panelling, soft daylight filtering, and bespoke storage',
    category: 'Bedroom Interiors',
  },
  projectKitchen: {
    src: '/images/gallery-kitchen-marble-island.webp',
    width: 1400,
    height: 934,
    alt: 'Conceptual modular kitchen design in Hyderabad featuring a stone island, matte charcoal cabinetry, and integrated dining counter',
    category: 'Modular Kitchens',
  },
  projectCommercial: {
    src: '/images/gallery-commercial-corridor.webp',
    width: 1400,
    height: 934,
    alt: 'Conceptual commercial interior design showing black-framed acoustic glass partitions and seamless micro-cement corridor flooring',
    category: 'Commercial Interiors',
  },
  projectContemporary: {
    src: '/images/project-contemporary-pavilion.webp',
    width: 1500,
    height: 1000,
    alt: 'Conceptual modern residence architecture combining cantilevered dark metal framing, natural timber cladding, and landscaped courtyard',
    category: 'Contemporary Spaces',
  },
  // Section 05 — Expertise (3 unique service images)
  serviceArchitecture: {
    src: '/images/service-architecture-villa.webp',
    width: 1500,
    height: 1000,
    alt: 'Contemporary residential architecture design illustrating clean horizontal cantilevers, deep overhangs, and natural ventilation',
    category: 'Architecture Service',
  },
  serviceInterior: {
    src: '/images/service-interior-living.webp',
    width: 1500,
    height: 1000,
    alt: 'Residential interior design concept with natural stone hearth, tailored millwork, and curated contemporary furniture',
    category: 'Interior Design Service',
  },
  serviceTurnkey: {
    src: '/images/service-turnkey-detailing.webp',
    width: 1400,
    height: 2100,
    alt: 'Turnkey interior detailing reference showcasing bespoke stone countertop, matte cabinetry, and coordinated lighting fixtures',
    category: 'Turnkey Solutions',
  },
  // Section 06 — Design Inspiration Editorial Gallery (6 unique magazine visuals)
  inspirationResidential: {
    src: '/images/gallery-residence-courtyard.webp',
    width: 1400,
    height: 933,
    alt: 'Conceptual contemporary home exterior reference with dark standing-seam metal, timber soffits, and double-height glazing',
    category: 'RESIDENTIAL',
  },
  inspirationLivingPortrait: {
    src: '/images/gallery-living-vaulted-timber.webp',
    width: 1200,
    height: 1600,
    alt: 'Conceptual living space design inspiration featuring steel arched glazing, timber ceiling beams, and limewashed masonry',
    category: 'LIVING SPACES',
  },
  inspirationLivingWide: {
    src: '/images/gallery-living-clerestory.webp',
    width: 1400,
    height: 738,
    alt: 'Conceptual home interior reference combining horizontal clerestory windows, monochrome seating, and oak carpentry',
    category: 'LIVING SPACES',
  },
  inspirationKitchen: {
    src: '/images/gallery-kitchen-oak-waterfall.webp',
    width: 1400,
    height: 934,
    alt: 'Conceptual modern modular kitchen inspiration with honed stone waterfall island, oak cabinets, and minimalist pendant lighting',
    category: 'KITCHENS',
  },
  inspirationBedroom: {
    src: '/images/gallery-bedroom-corner-glass.webp',
    width: 1400,
    height: 934,
    alt: 'Conceptual minimalist bedroom inspiration with wrap-around blackened-steel windows and warm wide-plank oak flooring',
    category: 'BEDROOMS',
  },
  inspirationCommercial: {
    src: '/images/gallery-commercial-studio.webp',
    width: 1400,
    height: 934,
    alt: 'Conceptual commercial workplace interior pairing charcoal joinery, concrete floors, and solid wood collaborative table',
    category: 'COMMERCIAL',
  },
  // Section 07 — Design Approach (4 unique process photographs)
  approachDiscover: {
    src: '/images/approach-discover-context.webp',
    width: 1400,
    height: 934,
    alt: 'Architectural site context study examining solar orientation, courtyard breezes, and residential proportions',
    category: 'Design Approach',
  },
  approachConceptualise: {
    src: '/images/approach-conceptualise-space.webp',
    width: 1400,
    height: 1050,
    alt: 'Conceptual interior space layout study balancing natural light flow, circulation, and furniture scale',
    category: 'Design Approach',
  },
  approachRefine: {
    src: '/images/approach-refine-materials.webp',
    width: 1400,
    height: 2100,
    alt: 'Architectural material detailing study joining timber louvers, powder-coated frames, and monochrome masonry',
    category: 'Design Approach',
  },
  approachDeliver: {
    src: '/images/gallery-living-staircase.webp',
    width: 1400,
    height: 933,
    alt: 'Coordinated contemporary residence interior with sculptural staircase, clean trim junctions, and natural daylight',
    category: 'Design Approach',
  },
  // Section 10 — CTA & Section 11 — Contact
  ctaPavilion: {
    src: '/images/cta-twilight-pavilion.webp',
    width: 1800,
    height: 1200,
    alt: 'Contemporary timber, concrete, and glass residential pavilion illuminated at dusk',
    category: 'CTA Residence',
  },
  contactCurves: {
    src: '/images/contact-architectural-curves.webp',
    width: 1400,
    height: 934,
    alt: 'Minimalist architectural concrete ribs and curved panel geometry under natural light',
    category: 'Architectural Detail',
  },
} as const satisfies Record<string, ImageAsset>;

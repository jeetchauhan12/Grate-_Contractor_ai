/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Service, 
  BeforeAfterProject, 
  Project, 
  Testimonial, 
  FAQ, 
  TimelineStep, 
  TrustBadge 
} from './types';

export const TRUST_BADGES: TrustBadge[] = [
  {
    title: "Licensed & Insured",
    subtitle: "State Registered",
    description: "Full liability coverage up to $5M & worker protection for total peace of mind."
  },
  {
    title: "Certified Professionals",
    subtitle: "In-House Experts",
    description: "Every technician, builder, and engineer is background-checked and highly credentialed."
  },
  {
    title: "Free On-Site Estimate",
    subtitle: "Transparent Pricing",
    description: "No-obligation site visits and highly detailed, itemized project costs."
  },
  {
    title: "Quality Guaranteed",
    subtitle: "Multi-Year Warranty",
    description: "We back our craftsmanship with an industry-leading 5-year structural warranty."
  }
];

export const SERVICES: Service[] = [
  {
    id: "home-renovations",
    title: "Home Renovation",
    description: "Complete whole-house transformation. We strip down older houses and deliver state-of-the-art modern architectural creations customized for your family.",
    iconName: "Hammer",
    features: ["Structural changes & walls repositioning", "HVAC, plumbing & electrical upgrades", "Premium fixtures & custom woodwork", "Energy-efficiency auditing"]
  },
  {
    id: "kitchen-remodeling",
    title: "Kitchen Remodeling",
    description: "The heart of your home made stunning. Custom cabinets, premium marble countertops, high-end built-in appliances, and smart workspace ergonomics.",
    iconName: "ChefHat",
    features: ["Custom hardwood cabinets & storage", "Granite, Quartz & Marble fabrication", "Under-cabinet & bespoke LED lighting", "Island layout optimization"]
  },
  {
    id: "bathroom-remodeling",
    title: "Bathroom Remodeling",
    description: "Transform your daily routine into a spa-like retreat. Walk-in rainfall showers, freestanding soaking tubs, smart plumbing, and heated tile floors.",
    iconName: "ShowerHead",
    features: ["Frameless glass enclosure showers", "Waterproof subflooring & tiling", "Custom double-vanity carpentry", "Premium smart-home water controls"]
  },
  {
    id: "interior-design",
    title: "Interior Design",
    description: "Cohesive visual narratives for your living and working spaces. Spatial planning, custom furniture selection, color schemes, and lighting design.",
    iconName: "Palette",
    features: ["Bespoke mood boarding & 3D renders", "Acoustic treatment & space partitioning", "Fabric, texture & paint pairing", "Fine art & accent styling integration"]
  },
  {
    id: "exterior-construction",
    title: "Exterior Construction",
    description: "Enhance your curb appeal and outdoor entertainment potential. Decks, patios, custom pergolas, outdoor kitchens, and modern concrete work.",
    iconName: "Home",
    features: ["Premium cedar & composite decking", "Architectural hardscaping & concrete", "Outdoor kitchen & fireplace builds", "All-weather masonry solutions"]
  },
  {
    id: "roofing-services",
    title: "Roofing Services",
    description: "Maximum protection for your valuable assets. High-end clay tiles, professional metal roofing, asphalt shingles, and commercial flat-roof coatings.",
    iconName: "Shield",
    features: ["Leak diagnosis & emergency sealing", "Heavy-gauge metal roofing shingles", "Soffit & fascia damage repair", "Certified solar roofing layouts"]
  },
  {
    id: "flooring-installation",
    title: "Flooring Installation",
    description: "The visual anchor of your property. Engineered hardwood, premium tile, luxury vinyl plank (LVP), and polished architectural concrete.",
    iconName: "Grid",
    features: ["Subfloor level assessment", "Dustless dust-containment sanding", "Precision diagonal & staggered laying", "Moisture barrier installations"]
  },
  {
    id: "painting-services",
    title: "Painting Services",
    description: "Flawless finishes with premium water-safe materials. Meticulous patching, sanding, dust-proofing, and multi-coat high-end painting.",
    iconName: "Paintbrush",
    features: ["Precision masking & furniture shielding", "Slab plastering & texture removal", "Mildew-proof paint applications", "Eco-friendly zero-VOC premium paints"]
  },
  {
    id: "commercial-construction",
    title: "Commercial Construction",
    description: "High-capacity commercial spaces built to code, on budget. Sophisticated corporate offices, retail spaces, medical facilities, and restaurants.",
    iconName: "Briefcase",
    features: ["ADA compliance & building code auditing", "Demolition & metal-stud partition walls", "Dedicated commercial fire protection", "Efficient HVAC zoning & distribution"]
  },
  {
    id: "structural-repairs",
    title: "Structural Repairs",
    description: "Stabilize and protect the core structural integrity of your building. Foundation leveling, beam retrofitting, seismic reinforcing, and rot repairs.",
    iconName: "Wrench",
    features: ["Underpinning & pier installations", "Load-bearing beam replacements", "Concrete crack epoxy injections", "Steel sister-joist reinforcements"]
  }
];

export const BEFORE_AFTER_PROJECTS: BeforeAfterProject[] = [
  {
    id: "ba-kitchen",
    title: "Modern Chef's Kitchen",
    category: "Kitchen Remodeling",
    description: "We converted a cramped, outdated 1980s maple kitchen into a highly spacious, premium culinary workspace with smart automation and imported Carrara marble.",
    beforeImage: "https://images.unsplash.com/photo-1565182999561-18d7dc61c2b4?auto=format&fit=crop&w=1200&q=80",
    afterImage: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=1200&q=80",
    details: {
      duration: "4 Weeks",
      budget: "$65,000 - $75,000",
      scope: "Full Gut, Custom Cabinetry, Quartz Waterfall Island, Integrated High-End Appliances"
    }
  },
  {
    id: "ba-bathroom",
    title: "Luxury Oasis Ensuite",
    category: "Bathroom Remodeling",
    description: "An uninspired bathroom remodeled into an ultra-premium personal spa featuring dual-zone rainfall walk-in shower, freestanding bathtub, and floor-to-ceiling porcelain panels.",
    beforeImage: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
    afterImage: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80",
    details: {
      duration: "3 Weeks",
      budget: "$35,000 - $42,000",
      scope: "Waterproofing, Radiant Floor Heating, Floating Double Vanity, Frameless Rainfall Pivot Door"
    }
  },
  {
    id: "ba-living",
    title: "Bespoke Great Room",
    category: "Home Renovation",
    description: "A dark, partitioned living area redesigned with double-height vaulted ceilings, structural support beams hidden, and a breathtaking hand-carved stone fireplace.",
    beforeImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    afterImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    details: {
      duration: "5 Weeks",
      budget: "$80,000 - $95,000",
      scope: "Load-bearing Wall Removal, Custom Timber Framing, Floor-to-ceiling Stone Facing, Oak Hardwoods"
    }
  },
  {
    id: "ba-office",
    title: "Creative Tech Hub",
    category: "Office Renovation",
    description: "We remodeled a dull, cubicle-restricted commercial space into an energetic, collaborative multi-zone office with high acoustic ratings and integrated digital boards.",
    beforeImage: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
    afterImage: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80",
    details: {
      duration: "6 Weeks",
      budget: "$120,000 - $145,000",
      scope: "Cubicle Demo, Glass Sound-Insulated Pods, Custom Boardroom Millwork, Smart Zoning Sensors"
    }
  },
  {
    id: "ba-exterior",
    title: "Mountainview Estate Facade",
    category: "Exterior Makeover",
    description: "Transformed an outdated, weathered standard vinyl house exterior into a showcase of state-of-the-art Shou Sugi Ban cedar siding and raw architectural steel accents.",
    beforeImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    afterImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    details: {
      duration: "7 Weeks",
      budget: "$150,000 - $180,000",
      scope: "Siding Demo, Rigid Foam Envelope Upgrade, Custom Cedar Cladding, Double-hung Architectural Windows"
    }
  }
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: "p1",
    title: "The Glass Pavilion Mansion",
    category: "Residential",
    location: "Beverly Hills, CA",
    budgetRange: "$2.5M - $3.0M",
    completionTime: "11 Months",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    description: "An architectural tour de force featuring custom cast foundation slabs, frameless 14ft glass walls, and an integrated thermal energy recovery utility layout."
  },
  {
    id: "p2",
    title: "Vanguard HQ Executive Floor",
    category: "Commercial",
    location: "Silicon Valley, CA",
    budgetRange: "$1.2M - $1.5M",
    completionTime: "5 Months",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    description: "A fast-tracked commercial buildout consisting of precision-engineered floor assemblies, high-density server integration, and structural glass offices."
  },
  {
    id: "p3",
    title: "Modernist Penthouse Conversion",
    category: "Renovation",
    location: "San Francisco, CA",
    budgetRange: "$450K - $520K",
    completionTime: "14 Weeks",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    description: "A highly complex high-rise redesign that included retrofitting load-bearing steel columns and constructing an custom cedar ceiling trellis with integrated sound buffers."
  },
  {
    id: "p4",
    title: "Pacific Horizon Solar Slates",
    category: "Roofing",
    location: "Malibu, CA",
    budgetRange: "$140K - $160K",
    completionTime: "3 Weeks",
    image: "https://images.unsplash.com/photo-1632759162443-113541bd94fd?auto=format&fit=crop&w=1200&q=80",
    description: "Bespoke composite slate roofing engineered to withstand catastrophic Pacific offshore gale-force winds, with low-profile integrated micro-inverter solar collectors."
  },
  {
    id: "p5",
    title: "Minimalist Loft Transformation",
    category: "Interior Design",
    location: "Seattle, WA",
    budgetRange: "$180K - $220K",
    completionTime: "8 Weeks",
    image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80",
    description: "Refurbishment of an industrial historic brick structure with suspended black concrete mezzanines, flush steel door frames, and direct warm indirect lighting tracks."
  },
  {
    id: "p6",
    title: "Lakeside Custom Boat House",
    category: "Residential",
    location: "Lake Tahoe, NV",
    budgetRange: "$850K - $980K",
    completionTime: "24 Weeks",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
    description: "A unique marine architectural marvel with hydro-tested reinforced piling foundations, marine-grade rot-resistant cedar framing, and multi-deck hosting structures."
  }
];

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    step: 1,
    title: "Consultation & Budgeting",
    description: "We meet on-site to inspect your property, discuss design priorities, perform basic dimensioning, and produce a fully itemized, item-by-item budget estimate.",
    duration: "1 - 3 Days"
  },
  {
    step: 2,
    title: "Permitting & Planning",
    description: "Our in-house architects draft detailed plans ensuring strict local code compliance and handle the entire bureaucracy of city building permit submissions.",
    duration: "1 - 3 Weeks"
  },
  {
    step: 3,
    title: "Design Approval & Rendering",
    description: "We review photorealistic 3D interior renders with you, finalizing material finishes, choosing marble slabs, custom cabinetry colors, and hardware fixtures.",
    duration: "4 - 7 Days"
  },
  {
    step: 4,
    title: "Surgical Construction",
    description: "Our licensed in-house crews carry out professional demolition and buildout. We run state-of-the-art air filters to isolate fine dust and secure daily safety protocols.",
    duration: "Varies by scope"
  },
  {
    step: 5,
    title: "Final Integrity Inspections",
    description: "We perform internal structural, hydraulic, and electrical stress tests, followed by the formal municipal city inspectors' sign-off on all structures.",
    duration: "2 - 4 Days"
  },
  {
    step: 6,
    title: "Handover & Professional Clean",
    description: "Your space undergoes deep commercial post-construction cleaning. We hand over keys with an itemized maintenance file and your 5-year structural warranty certificate.",
    duration: "1 Day"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Benjamin Vance",
    role: "CEO, Vanguard Logistics",
    projectType: "HQ Commercial Renovation",
    rating: 5,
    review: "This team operates on an entirely different level of precision. Their itemized budgeting was accurate to within 1.2%, the crews worked in double shifts to hit our strict compliance deadlines, and the post-build handoff was completely flawless. Standard-setters of the industry.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&h=120&q=80",
    date: "March 2026"
  },
  {
    id: "t2",
    name: "Dr. Eleanor Sterling",
    role: "Owner, Sterling Dental Care",
    projectType: "Full Medical Office Build",
    rating: 5,
    review: "Remodeling a sterile medical office requires deep understanding of federal gas, specialized electrical, and custom sink plumbing codes. They obtained permits effortlessly and completed the physical buildout ahead of schedule. Truly brilliant contractors.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80",
    date: "January 2026"
  },
  {
    id: "t3",
    name: "Marcus & Olivia Thorne",
    role: "Private Homeowners",
    projectType: "Full Residential Gut & Build",
    rating: 5,
    review: "The before-and-after comparison slider on their site corresponds exactly to what they delivered! They turned our weathered 1970s mountain chalet into a stunning modernist marvel. The clean air isolation was a life saver as we stayed on-site for half the build.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80",
    date: "April 2026"
  }
];

export const FAQS: FAQ[] = [
  {
    id: "faq1",
    question: "Do you provide completely free, itemized estimates?",
    answer: "Absolutely. We provide free on-site consultations of 1-2 hours. Following the consultation, our estimators draft a comprehensive multi-page quote detailing material units, dynamic labor hours, specific equipment allocations, and regulatory permit fees. There are zero hidden costs."
  },
  {
    id: "faq2",
    question: "How long does a typical kitchen or bathroom renovation take?",
    answer: "A standard master bathroom remodeling takes 2 to 3 weeks. A full custom kitchen renovation ranges from 3 to 5 weeks, depending on custom cabinet fabrication times. We always outline major project milestones and a guaranteed completion date inside the legally signed contract."
  },
  {
    id: "faq3",
    question: "Are you fully licensed, bonded, and insured in the state?",
    answer: "Yes, we are fully General Contractor licensed (Lic #GC-98240-5A), bonded, and backed by a comprehensive general liability insurance policy of up to $5,000,000. All on-site staff are fully covered by workers' compensation, providing complete legal protection for our clients."
  },
  {
    id: "faq4",
    question: "What geographical areas do you service?",
    answer: "We proudly service all major residential and commercial sectors across high-density regions, including California coastline cities (Malibu, Beverly Hills, CA, Silicon Valley, CA), down to surrounding master-planned residential communities within a 75-mile radius of our offices."
  },
  {
    id: "faq5",
    question: "Do you offer structural warranties on your craftsmanship?",
    answer: "Yes, we stand behind our excellence. Every completed project receives a legal written 5-Year Structural Integrity Warranty and a 1-Year comprehensive mechanical warranty. If any joint, seal, pipe, tiling, or structural element exhibits wear due to build defect, we repair it instantly."
  }
];

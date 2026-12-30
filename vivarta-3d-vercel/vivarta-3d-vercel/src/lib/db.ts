import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  process.env.DATABASE_URL
    ? globalForPrisma.prisma ?? new PrismaClient()
    : null;

if (process.env.NODE_ENV !== "production" && prisma) {
  globalForPrisma.prisma = prisma;
}

export interface DemoProject {
  id: string;
  projectCode: string;
  name: string;
  category: "Commercial" | "Residential" | "Industrial" | "Infrastructure" | "Interior";
  location: string;
  clientName: string;
  leadArchitect: string;
  description: string;
  status: string;
  progressPercent: number;
  budgetCr: number;
  spentCr: number;
  spi: number;
  cpi: number;
  reraId: string;
  specs: {
    area: string;
    floors: string;
    structure: string;
    completion: string;
  };
  milestones: {
    title: string;
    date: string;
    status: "COMPLETED" | "IN_PROGRESS" | "UPCOMING";
  }[];
}

export const DEMO_PROJECTS: DemoProject[] = [
  {
    id: "vvt-2026-089",
    projectCode: "VVT-2026-089",
    name: "Vivarta Tech Park & Commercial Towers",
    category: "Commercial",
    location: "Wakad, PCMC, Pune",
    clientName: "Dynasty Tech Infrastructure",
    leadArchitect: "Ar. M. Shinde",
    description:
      "Grade-A twin commercial towers featuring modular floorplates, LEED Gold sustainability standards, 3-level basement parking, skybridge atrium at Level 18, and integrated BMS.",
    status: "Under Construction",
    progressPercent: 72,
    budgetCr: 38.5,
    spentCr: 26.8,
    spi: 0.97,
    cpi: 0.98,
    reraId: "P5210002489",
    specs: {
      area: "420,000 Sq.Ft",
      floors: "G + 24 Floors (Twin Towers)",
      structure: "Composite Post-Tensioned RCC",
      completion: "Q4 2027",
    },
    milestones: [
      { title: "Excavation & Deep Piling", date: "Dec 2024", status: "COMPLETED" },
      { title: "Substructure & 3-Level Basement", date: "May 2025", status: "COMPLETED" },
      { title: "Podium & Amenities RCC", date: "Nov 2025", status: "COMPLETED" },
      { title: "Superstructure Core (Floor 18/24)", date: "Dec 2026", status: "IN_PROGRESS" },
      { title: "Unitized Facade Glazing & MEP", date: "Q2 2027", status: "UPCOMING" },
      { title: "Interior Fitout & Handover", date: "Q4 2027", status: "UPCOMING" },
    ],
  },
  {
    id: "vvt-2026-074",
    projectCode: "VVT-2026-074",
    name: "Vivarta Skyline Luxury Township",
    category: "Residential",
    location: "Ravet, PCMC, Pune",
    clientName: "Vivarta Urban Spaces",
    leadArchitect: "Ar. S. Deshpande",
    description:
      "Master-planned residential township featuring 4 high-rise towers, podium landscaped gardens, solar microgrid roofing, and smart-home automation.",
    status: "Superstructure",
    progressPercent: 64,
    budgetCr: 54.2,
    spentCr: 38.1,
    spi: 0.96,
    cpi: 0.97,
    reraId: "P5210003112",
    specs: {
      area: "680,000 Sq.Ft",
      floors: "4 Towers × 22 Floors",
      structure: "Mivan Aluminum Formwork RCC",
      completion: "Q2 2028",
    },
    milestones: [
      { title: "Master Plan & RERA Approval", date: "Aug 2024", status: "COMPLETED" },
      { title: "Foundation & Podium Deck", date: "Jun 2025", status: "COMPLETED" },
      { title: "Tower A & B Structure (L16)", date: "Dec 2026", status: "IN_PROGRESS" },
      { title: "Clubhouse & Landscape", date: "Q3 2027", status: "UPCOMING" },
    ],
  },
  {
    id: "vvt-2026-092",
    projectCode: "VVT-2026-092",
    name: "Chakan Precision Industrial & Logistics Park",
    category: "Industrial",
    location: "Chakan MIDC, Pune",
    clientName: "Sahyadri Auto Components",
    leadArchitect: "Eng. R. Kulkarni",
    description:
      "Turnkey pre-engineered industrial manufacturing and warehousing complex with 1.2 MW rooftop solar array, FM2 laser-screeded flooring, and heavy crane girders.",
    status: "Finishing",
    progressPercent: 88,
    budgetCr: 18.4,
    spentCr: 11.2,
    spi: 0.99,
    cpi: 1.02,
    reraId: "MIDC-CHK-2026",
    specs: {
      area: "215,000 Sq.Ft",
      floors: "14m Clear Height PEB Bays",
      structure: "Pre-Engineered Steel Portal",
      completion: "Q1 2027",
    },
    milestones: [
      { title: "Site Grading & Pedestals", date: "Jan 2026", status: "COMPLETED" },
      { title: "PEB Steel Erection", date: "Jul 2026", status: "COMPLETED" },
      { title: "Solar Roof & Fire Fighting", date: "Dec 2026", status: "IN_PROGRESS" },
      { title: "Commissioning & Handover", date: "Feb 2027", status: "UPCOMING" },
    ],
  },
  {
    id: "vvt-2026-104",
    projectCode: "VVT-2026-104",
    name: "PCMC Elevated Urban Viaduct & Transit Hub",
    category: "Infrastructure",
    location: "Hinjawadi–Wakad Corridor, Pune",
    clientName: "Pune Metro Feeder Infra",
    leadArchitect: "Eng. V. Joshi",
    description:
      "Elevated segmental box-girder viaduct, pier-cap engineering, and multi-modal transit plaza engineered for high-density urban mobility.",
    status: "Pier & Girder Erection",
    progressPercent: 52,
    budgetCr: 31.6,
    spentCr: 16.4,
    spi: 0.94,
    cpi: 0.95,
    reraId: "INFRA-PCMC-104",
    specs: {
      area: "3.4 km Elevated Corridor",
      floors: "68 Structural Piers",
      structure: "Precast Segmental Box Girder",
      completion: "Q3 2027",
    },
    milestones: [
      { title: "Geotech Survey & Pile Caps", date: "Mar 2026", status: "COMPLETED" },
      { title: "Pier Shafts & Caps (48/68)", date: "Dec 2026", status: "IN_PROGRESS" },
      { title: "Girder Launching & Deck", date: "Q2 2027", status: "UPCOMING" },
    ],
  },
];

export const SHOWCASE_CARDS = [
  { id: "01", title: "Commercial High-Rise", tag: "LIVE 3D MODEL", category: "Commercial", projectId: "vvt-2026-089", summary: "Multi-tower active high-rise construction with tower cranes, climbing formwork, and glass curtain-wall installation." },
  { id: "02", title: "Residential Township", tag: "BIM SYNCED", category: "Residential", projectId: "vvt-2026-074", summary: "3D master-planned luxury township with podium landscaping, multi-wing towers, and urban amenities." },
  { id: "03", title: "Heavy Site Equipment", tag: "3D EQUIPMENT", category: "Infrastructure", projectId: "vvt-2026-104", summary: "Deep foundation operation featuring excavators, crawler cranes, rotary piling rigs, and concrete boom pumps." },
  { id: "04", title: "Structural BIM Model", tag: "REVIT / IFC MODEL", category: "Commercial", projectId: "vvt-2026-089", summary: "Transparent engineering X-ray rendering displaying composite steel frames, structural slabs, and core MEP systems." },
  { id: "05", title: "Luxury Corporate Interior", tag: "3D INTERIOR", category: "Interior", projectId: "vvt-2026-089", summary: "Immersive interior walkthrough of a multi-level corporate atrium with travertine, brass accents, and green wall." },
  { id: "06", title: "Infrastructure & Metro", tag: "3D INFRASTRUCTURE", category: "Infrastructure", projectId: "vvt-2026-104", summary: "Elevated urban rapid transit viaduct, precast girder launching, and metro flyover infrastructure." },
  { id: "07", title: "Industrial Complex", tag: "INDUSTRIAL BIM", category: "Industrial", projectId: "vvt-2026-092", summary: "Manufacturing and warehousing facility with solar roof structures, steel portal framing, and logistics bays." },
  { id: "08", title: "Luxury Turnkey Residence", tag: "TURNKEY RESIDENTIAL", category: "Residential", projectId: "vvt-2026-074", summary: "Modern cantilevered hillside villa blending natural Pune basalt stone, glass balustrades, and concrete." },
  { id: "09", title: "Foundation Engineering", tag: "3D FOUNDATION", category: "Commercial", projectId: "vvt-2026-089", summary: "Deep basement excavation, structural rebar reinforcement mats, rotary piling, and ground engineering." },
];

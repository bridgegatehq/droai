import {
  AbuadLogo,
  AfdbLogo,
  AfdLogo,
  BradfordLogo,
  CfiLogo,
  DarLogo,
  EssexLogo,
  GencgovLogo,
  IrcaLogo,
  IsdbLogo,
  StanfordLogo,
  ThomasChaseLogo,
  UndpLogo,
  UnitarLogo,
  WorldBankLogo,
} from "@/components/Logos";
import type { ReactNode } from "react";

/* ------------------------------- Affiliations ------------------------------ */

export const affiliations = [
  "World Bank",
  "African Development Bank Group",
  "GenCGov",
  "University of Essex",
  "University of Bradford",
];

/* --------------------------------- Hero copy ------------------------------- */

export const hero = {
  role: "Environmental & Social Development Specialist",
  name: "Alaanuloluwa Obaisi",
  lede: "Environmental and social safeguards, climate adaptation and natural resource governance.",
};

/* ---------------------------------- About --------------------------------- */

export const about = {
  lede: "Environmental and social development specialist with over 12 years of experience identifying, managing and mitigating environmental and social risks associated with development programmes and infrastructure projects. My work covers safeguards, climate adaptation, sustainable agriculture and natural resource governance.",
  years: "12",
  yearsSuffix: "+",
  yearsLabel: "Years in practice",
  institutions: "5",
  institutionsLabel: "Institutions",
  principle:
    "Guided by international best practice and a strong commitment to the Sustainable Development Goals, delivering inclusive, practical and sustainable outcomes that recognise communities as essential partners in development.",
};

export const qualifications = [
  { title: "MSc Environment & Resource Management", org: "University of Essex" },
  { title: "Researcher", org: "University of Essex" },
  { title: "Researcher", org: "University of Bradford" },
  { title: "Former Lecturer, Agricultural Economics", org: "Afe Babalola University" },
];

export type License = {
  title: string;
  org: string;
  meta: string;
  logo: ReactNode;
};

export const licenses: License[] = [
  {
    title: "Innovation and Entrepreneurship",
    org: "Stanford University",
    meta: "Issued Oct 2023",
    logo: <StanfordLogo className="h-9 w-9" />,
  },
  {
    title: "Introduction to ESG",
    org: "Corporate Finance Institute (CFI)",
    meta: "Credential ID 35311232",
    logo: <CfiLogo className="h-9 w-9" />,
  },
  {
    title: "E-Course on Climate Change",
    org: "UNITAR",
    meta: "Issued Oct 2018",
    logo: <UnitarLogo className="h-9 w-9" />,
  },
  {
    title: "World Bank Environmental and Social Framework",
    org: "The World Bank Group",
    meta: "Issued Apr 2019",
    logo: <WorldBankLogo className="h-7" />,
  },
  {
    title: "ISO 9001 Lead Implementer",
    org: "IRCA Global Group",
    meta: "Credential ID 2020/QIS/P061",
    logo: <IrcaLogo className="h-7" />,
  },
];

/* -------------------------------- Expertise -------------------------------- */

export const expertiseIntro = {
  count: 10,
  label: "Core areas of practice",
};

export type Expertise = {
  title: string;
  blurb: string;
  icon: string;
};

export const expertise: Expertise[] = [
  {
    title: "Environmental & Social Safeguards",
    blurb: "Screening, risk classification, instrument review",
    icon: "shield",
  },
  {
    title: "Climate Change Adaptation",
    blurb: "Climate risk, adaptation planning, resilience",
    icon: "thermometer",
  },
  {
    title: "Sustainable Agriculture",
    blurb: "Food systems, soil health, farm-level practice",
    icon: "plant",
  },
  {
    title: "Natural Resource Governance",
    blurb: "Water, land and forest rights, tenure, access",
    icon: "droplet",
  },
  {
    title: "Impact Assessment & Compliance",
    blurb: "ESIA, ESMP and RAP preparation and monitoring",
    icon: "clipboard",
  },
  {
    title: "Land Degradation & Rural Livelihoods",
    blurb: "Gully erosion, desertification, lost land",
    icon: "terrain",
  },
  {
    title: "Waste Management",
    blurb: "Waste streams, participation, circular approaches",
    icon: "recycle",
  },
  {
    title: "Stakeholder Engagement",
    blurb: "Consultation, disclosure, grievance redress",
    icon: "people",
  },
  {
    title: "Environmental Education",
    blurb: "Curriculum, public awareness, capacity building",
    icon: "book",
  },
  {
    title: "Development Finance Aligned Practice",
    blurb: "Aligned to World Bank, AfDB and funder standards",
    icon: "bank",
  },
];

/** Sectors from the professional profile, shown in the About section. */
export const sectors = [
  "Infrastructure",
  "Construction",
  "Mining",
  "Water & sanitation",
  "Renewable energy",
  "Climate action",
  "Sustainability",
  "Agriculture & Resource Management",
  "Research",
  "Advocacy",
];

/* ------------------------------- Safeguards tabs --------------------------- */

export type Instrument = { code: string; title: string; blurb: string; icon: string };

export const instruments: Instrument[] = [
  {
    code: "ESIA",
    title: "Environmental and Social Impact Assessment",
    blurb: "Identifies likely impacts of a proposed project, and the measures that avoid, minimise or offset them.",
    icon: "search",
  },
  {
    code: "ESMF",
    title: "Environmental and Social Management Framework",
    blurb: "Sets the rules for programmes whose sub-project sites and designs are not yet known.",
    icon: "layers",
  },
  {
    code: "ESMP",
    title: "Environmental and Social Management Plan",
    blurb: "Turns mitigation into measurable actions, responsibilities and monitoring indicators.",
    icon: "clipboard",
  },
  {
    code: "RAP",
    title: "Resettlement Action Plan",
    blurb: "Covers census, entitlements, consultation and livelihood restoration for affected people.",
    icon: "home",
  },
  {
    code: "RPF",
    title: "Resettlement Policy Framework",
    blurb: "Sets resettlement principles where land needs only emerge during implementation.",
    icon: "route",
  },
  {
    code: "SEP",
    title: "Stakeholder Engagement Plan",
    blurb: "Plans consultation, disclosure and grievance channels, including for vulnerable groups.",
    icon: "people",
  },
];

export const safeguardClients = [
  "Development agencies",
  "International NGOs",
  "Policy institutions",
  "Implementation partners",
  "Infrastructure programmes",
];

/**
 * International institutions whose funded programmes and projects he has
 * contributed to. Uses the compulsorily attached logos.
 */
export const fundingInstitutions: { label: string; node: ReactNode }[] = [
  { label: "World Bank Group", node: <WorldBankLogo className="h-12 sm:h-14" /> },
  { label: "African Development Bank Group", node: <AfdbLogo className="h-14 sm:h-16" /> },
  { label: "Agence Française de Développement", node: <AfdLogo className="h-12 sm:h-14" /> },
  { label: "Islamic Development Bank", node: <IsdbLogo className="h-14 sm:h-16" /> },
  { label: "United Nations Development Programme", node: <UndpLogo className="h-12 sm:h-14" /> },
];

/** Institutions of employment, engagement and academic affiliation. */
export const affiliationLogos: { label: string; node: ReactNode }[] = [
  { label: "African Development Bank Group", node: <AfdbLogo className="h-12 sm:h-14" /> },
  { label: "World Bank Group", node: <WorldBankLogo className="h-12 sm:h-14" /> },
  { label: "GenCGov", node: <GencgovLogo tone="light" className="h-12 sm:h-14" /> },
  { label: "University of Essex", node: <EssexLogo className="h-12 sm:h-14" /> },
  { label: "University of Bradford", node: <BradfordLogo className="h-12 sm:h-14" /> },
  { label: "Afe Babalola University", node: <AbuadLogo className="h-12 sm:h-14" /> },
  { label: "Islamic Development Bank", node: <IsdbLogo className="h-12 sm:h-14" /> },
  { label: "Agence Française de Développement", node: <AfdLogo className="h-12 sm:h-14" /> },
  { label: "United Nations Development Programme", node: <UndpLogo className="h-12 sm:h-14" /> },
];

/* ------------------------------- Experience -------------------------------- */

export type ExperienceCardItem = {
  logo?: ReactNode;
  title: string;
  subtitle: string;
  bullets: string[];
};

/**
 * Experience cards matching the attached screenshot:
 * 1. AfDB
 * 2. World Bank
 * 3. University of Essex
 * 4. University of Bradford
 * Followed quietly by GenCGov and ongoing engagements.
 */
export const experienceCards: ExperienceCardItem[] = [
  {
    logo: <AfdbLogo className="h-16 sm:h-[4.5rem]" />,
    title: "Environmental and Social Consultant",
    subtitle: "African Development Bank Group, consulting",
    bullets: [
      "ESMF, ESMP, RPF and RAP review against bank policy.",
      "Sub project screening and compliance monitoring.",
    ],
  },
  {
    logo: <WorldBankLogo className="h-14 sm:h-16" />,
    title: "Environmental and Social Development Technical Assistant",
    subtitle: "World Bank, technical assistance",
    bullets: [
      "Instrument review against the Environmental and Social Framework.",
      "Coordination with government counterparts on social compliance.",
    ],
  },
  {
    logo: <EssexLogo className="h-12 sm:h-14" />,
    title: "Researcher",
    subtitle: "University of Essex, current",
    bullets: [
      "Climate adaptation, environmental management, resource governance.",
    ],
  },
  {
    logo: <BradfordLogo className="h-12 sm:h-14" />,
    title: "Researcher",
    subtitle: "University of Bradford, affiliation",
    bullets: [
      "Sustainability and environmental systems research.",
    ],
  },
  {
    logo: <GencgovLogo tone="light" className="h-12 sm:h-14" />,
    title: "Team Member",
    subtitle: "GenCGov, affiliation",
    bullets: [
      "Specialist support in sustainability policy, climate change mitigation and adaptation.",
      "Gender equality and women's economic empowerment in climate action.",
    ],
  },
  {
    logo: <DarLogo className="h-16 sm:h-[4.75rem]" />,
    title: "Social Safeguard Expert",
    subtitle: "Dar, a Sidara company · Sep 2021 – Nov 2022",
    bullets: [
      "Social safeguard implementation inspection on the Ibadan Urban Flood Management Project (IUFMP).",
      "ESMP implementation, GBV mapping and response, stakeholder engagement, and supervision of bank policies and standards.",
    ],
  },
  {
    logo: <ThomasChaseLogo className="h-14 sm:h-16" />,
    title: "Environmental and Social Safeguard Specialist",
    subtitle: "Thomas Chase Africa Ltd · Mar 2018 – Aug 2021",
    bullets: [
      "Preparation and implementation of ESMP, ESIA, RAP, GRM and GBV/SEA response plans.",
      "OHSMS, emergency preparedness, environmental audits, and health and safety training.",
    ],
  },
  {
    logo: <AbuadLogo className="h-16 sm:h-[4.75rem]" />,
    title: "Lecturer, Agricultural Economics",
    subtitle: "Afe Babalola University, former",
    bullets: [
      "Instruction and research in agricultural resource economics and policy.",
    ],
  },
];

/* ---------------------------------- Field ---------------------------------- */

export const fieldImages = [
  {
    src: "images/oai5.jpg",
    alt: "Rural road severed by an advancing gully, with the carriageway collapsed into the channel",
  },
  { src: "images/oai1.jpg", alt: "Gully erosion advancing across farmland, exposing subsoil and severed drainage lines" },
  { src: "images/oai3.jpg", alt: "Community consultation during a safeguards mission" },
  { src: "images/oai4.jpg", alt: "Site walkover inspection as part of environmental and social compliance monitoring" },
  { src: "images/oai7.jpg", alt: "Water course and erosion control works under supervision" },
  { src: "images/oai8.jpg", alt: "Monitoring visit to a rural road and drainage rehabilitation site" },
  { src: "images/oai10.jpg", alt: "Consultation and disclosure meeting with affected community members" },
];

/* --------------------------------- Research -------------------------------- */

export const researchTopics = [
  "Climate Adaptation",
  "Sustainable Agriculture",
  "Land Degradation",
  "Natural Resource Management",
  "Safeguards & Compliance",
  "Environmental Education",
];

export const profiles = {
  scholar: "https://scholar.google.com/citations?user=pOPVCmYAAAAJ&hl=en",
  researchgate: "https://www.researchgate.net/profile/Alaanuloluwa-Obaisi",
  linkedin: "https://www.linkedin.com/in/alaanuloluwa-obaisi",
  gencgov: "https://gencgov.org/our-team/alaanuloluwa-obaisi/",
};

export const email = "obaisialaanuloluwa@gmail.com";

export const book = {
  amazon: "https://www.amazon.co.uk/Climate-Adaptation-Kids-Alaanuloluwa-Obaisi-ebook/dp/B0F3DBZXGZ/",
  slug: "books/climate-adaptation-for-kids",
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Safeguards", href: "#safeguards" },
  { label: "Field", href: "#field" },
  { label: "Research", href: "#research" },
  { label: "Books", href: "#books" },
  { label: "Contact", href: "#contact" },
];

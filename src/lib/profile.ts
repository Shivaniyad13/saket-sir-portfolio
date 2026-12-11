export type Role = {
  company: string;
  role: string;
  start: string;
  end: string;
  current: boolean;
  tenure?: string;
  summary?: string;
  highlights?: string[];
  href?: string;
  kind: "nonprofit" | "government" | "venture" | "research" | "initiative";
};

export type Education = {
  school: string;
  detail: string;
  years: string;
};

export type Initiative = {
  name: string;
  tagline: string;
  description: string;
  href?: string;
  hrefLabel?: string;
  accent: "amber" | "teal";
};

export const profile = {
  name: "Saket Mani Trivedi",
  initials: "SMT",
  headline: "Mission Bharat · GRS India Group · Khushi Centre",
  currentTitle: "President",
  currentOrg: "Khushi Centre for Rehabilitation & Research",
  tagline:
    "Building rehabilitation, renewable energy and nation-building programmes that reach people at the last mile.",
  about: [
    "An experienced president with a demonstrated history of working in the non-profit organisation management industry. Skilled in management, healthcare management, healthcare, policy analysis and life sciences.",
    "A strong business development professional with a bioinformatics focus in neurophysiology from the All India Institute of Medical Sciences — carrying research discipline into the design of public programmes, institutions and enterprises.",
  ],
  pullQuote:
    "Guide, support, development, research, planning, coordination, growth, strategies, execution, mitigation, management and nation building.",
  links: {
    linkedin: "https://www.linkedin.com/in/saketmanitrivedi",
    activity: "https://www.linkedin.com/in/saketmanitrivedi/recent-activity/all/",
    facebook: "https://www.facebook.com/isaketmani",
    x: "https://x.com/indiansaket",
    khushi: "https://khushicentre.in",
    missionBharat: "https://www.missionbharat.org",
  },
  stats: [
    { value: "2008", label: "Leading KCRR since" },
    { value: "6", label: "Concurrent leadership roles" },
    { value: "20", label: "Listed professional skills" },
    { value: "3", label: "Languages spoken" },
  ],
  languages: ["English", "Hindi", "Sanskrit"],
};

export const experience: Role[] = [
  {
    company: "Khushi Centre for Rehabilitation & Research",
    role: "President",
    start: "Jul 2008",
    end: "Present",
    current: true,
    tenure: "17+ yrs",
    summary:
      "Guide, support, development, research, planning, coordination, growth, strategies, execution, mitigation, management and nation building.",
    highlights: [
      "Leads a non-profit of 11–50 people focused on rehabilitation and research",
      "Sets strategy, research agenda and programme delivery across the centre",
    ],
    href: "https://www.linkedin.com/company/khushi-centre-for-rehabilitation-research",
    kind: "nonprofit",
  },
  {
    company: "NITI Aayog",
    role: "Mentor — Atal Innovation Mission",
    start: "Feb 2020",
    end: "Present",
    current: true,
    tenure: "6+ yrs",
    summary:
      "Mentoring the Atal Innovation Mission ecosystem — supporting young innovators and institution-level problem solving.",
    href: "https://www.linkedin.com/company/nitiaayog",
    kind: "government",
  },
  {
    company: "Mission Bharat",
    role: "Convener",
    start: "Aug 2019",
    end: "Present",
    current: true,
    tenure: "7+ yrs",
    summary:
      "Bharat Punarnirman Mission — an initiative of Khushi Centre for Rehabilitation and Research for mass awareness about government schemes and programmes, block adoption and adaptation, and Sampark se Siddhi for uniting fellow Bhartiya around peace, prosperity and resilience.",
    highlights: [
      "Mass awareness of government schemes and programmes",
      "Block adoption and adaptation programme",
      "Sampark se Siddhi — uniting citizens for peace, prosperity and resilience",
    ],
    href: "https://www.missionbharat.org",
    kind: "initiative",
  },
  {
    company: "GRS India Group",
    role: "Chief Executive Officer",
    start: "Jun 2015",
    end: "Present",
    current: true,
    tenure: "11+ yrs",
    summary:
      "Design, research and analysis; manufacturing, trade, services, technology and innovation for specialised products in renewable energy and rehabilitation.",
    highlights: [
      "Erection, commissioning, installation, maintenance, repair and transmission for power projects",
      "Solar energy, micro and small hydro power, and waste-to-energy systems",
    ],
    kind: "venture",
  },
  {
    company: "Koshi Challenge",
    role: "Coordinator",
    start: "Jan 2008",
    end: "Jan 2010",
    current: false,
    tenure: "2 yrs",
    summary:
      "Coordinating with local, state, national and international organisations and individuals on orientation and field operation management.",
    kind: "initiative",
  },
  {
    company: "All India Institute of Medical Sciences (AIIMS)",
    role: "Research",
    start: "Jul 2003",
    end: "Nov 2006",
    current: false,
    tenure: "3 yrs 4 mos",
    summary:
      "Correlation studies with animal and human models, basic neuroscience research, and simulation model / technology development.",
    href: "https://www.linkedin.com/company/aiimsdelhi",
    kind: "research",
  },
];

export const initiatives: Initiative[] = [
  {
    name: "Mission Bharat",
    tagline: "Bharat Punarnirman Mission",
    description:
      "A citizen-facing movement for mass awareness of government schemes, block-level adoption, and Sampark se Siddhi — connecting people around peace, prosperity and resilience.",
    href: "https://www.missionbharat.org",
    hrefLabel: "missionbharat.org",
    accent: "amber",
  },
  {
    name: "Khushi Centre",
    tagline: "Rehabilitation & research",
    description:
      "A non-profit institution working across rehabilitation, research and community support — the operational base from which several national initiatives are run.",
    href: "https://khushicentre.in",
    hrefLabel: "khushicentre.in",
    accent: "teal",
  },
  {
    name: "GRS India Group",
    tagline: "Renewable energy & rehabilitation tech",
    description:
      "Design, manufacturing and EPC for solar, micro and small hydro, and waste-to-energy projects — plus specialised rehabilitation products.",
    accent: "amber",
  },
  {
    name: "Atal Innovation Mission",
    tagline: "Mentoring at NITI Aayog",
    description:
      "Mentoring young innovators and institution-level teams inside the Atal Innovation Mission ecosystem since 2020.",
    accent: "teal",
  },
];

export const skillGroups: { title: string; items: string[] }[] = [
  {
    title: "Leadership & Management",
    items: [
      "Management",
      "Change Management",
      "Strategic Planning",
      "Program Management",
      "Project Management",
      "Project Planning",
      "Team Building",
    ],
  },
  {
    title: "Healthcare & Life Sciences",
    items: [
      "Healthcare",
      "Healthcare Management",
      "Hospitals",
      "Nursing",
      "Public Health",
      "Life Sciences",
    ],
  },
  {
    title: "Policy & Research",
    items: ["Policy", "Policy Analysis", "Research", "Data Analysis"],
  },
  {
    title: "Communication & Community",
    items: ["Nonprofits", "Public Speaking", "Teaching"],
  },
];

export const education: Education[] = [
  {
    school: "All India Institute of Medical Sciences (AIIMS)",
    detail: "Bioinformatics · Neurophysiology",
    years: "2003 — 2006",
  },
  {
    school: "Bioinformatics Institute of India, Noida",
    detail: "Bioinformatics",
    years: "— 2003",
  },
  {
    school: "Sarvodaya Coed School, Jaidev Park, New Delhi",
    detail: "High School · Biology / Biological Sciences",
    years: "1993 — 1999",
  },
  {
    school: "Saint Giri, Patel Nagar",
    detail: "Basic education · Primary schooling",
    years: "1987 — 1992",
  },
];

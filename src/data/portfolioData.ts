export interface LightboxImage {
  src: string;
  alt: string;
  caption: string;
}

export interface NavChapter {
  id: string;
  label: string;
  hanzi: string;
}

export type SkillIconKey =
  | "playwright"
  | "k6"
  | "burp"
  | "devtools"
  | "security"
  | "github"
  | "cloud"
  | "database"
  | "code";

export interface SkillItem {
  name: string;
  iconClass?: string;
  iconKey?: SkillIconKey;
  detail: string;
}

export interface SkillCategory {
  id: string;
  legend: string;
  hanzi: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  employmentType: string;
  period: string;
  location: string;
  hanziStamp: string;
  summary: string;
  highlights: string[];
  skills: string[];
}

export interface ImpactArea {
  title: string;
  hanzi: string;
  description: string;
}

export interface ThesisZone {
  id: string;
  label: string;
  color: string;
  xPercent: number;
  yPercent: number;
  summary: string;
}

export interface AchievementEntry {
  id: string;
  date: string;
  hanziRank: string;
  title: string;
  location?: string;
  role?: string;
  badge: string;
  description: string;
  highlight?: string;
  photos: LightboxImage[];
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  date: string;
  expires?: string;
  year: "2025" | "2026";
  category: string;
  image?: string;
  orientation: "landscape" | "portrait";
  caption: string;
  credentialId?: string;
  credentialUrl?: string;
  associatedSkill?: string;
}

export interface ContactChannel {
  label: string;
  hanzi: string;
  display: string;
  href: string;
  external?: boolean;
  copyValue?: string;
}

export const NAV_CHAPTERS: NavChapter[] = [
  { id: "top", label: "Intro", hanzi: "序" },
  { id: "about", label: "About", hanzi: "伝" },
  { id: "experience", label: "Experience", hanzi: "歴" },
  { id: "skills", label: "Skills", hanzi: "技" },
  { id: "thesis", label: "Thesis", hanzi: "図" },
  { id: "achievements", label: "Achievements", hanzi: "武" },
  { id: "certifications", label: "Certifications", hanzi: "証" },
  { id: "contact", label: "Contact", hanzi: "縁" },
];

export const PROFILE = {
  firstName: "Renniel Khervy",
  lastName: "Lomibao",
  monogram: "RKL",
  sealChar: "仁",
  rolePrimary: "Quality Assurance Engineer",
  roleSecondary: "Test Automation & Web Developer",
  currentCompany: "S.P. Madrid",
  tagline:
    "QA Engineer at S.P. Madrid bridging development speed and software quality through Playwright E2E automation (JS/TS), k6 load testing, Burp Suite security checks, and full-stack web engineering.",
  portrait: {
    src: "image/profile.jpg",
    alt: "Renniel Khervy Lomibao",
    caption:
      "Renniel Khervy Lomibao — QA Engineer at S.P. Madrid · BS Computer Science (VMUF)",
    tag: "QA ENGINEER · CS GRADUATE",
  },
  aboutLead:
    "I bridge the gap between development speed and software quality by building robust automation frameworks, implementing CI/CD workflows, and stress-testing applications to their limits. Combining manual precision, E2E test automation, and full-stack web development (React, TypeScript, PHP, and Web3), I ensure modern web applications are secure, responsive, and production-ready.",
  impactAreas: [
    {
      title: "Framework-Agnostic E2E Automation",
      hanzi: "自動",
      description:
        "Architecting scalable Playwright frameworks in JavaScript & TypeScript to test React, Angular, Vue, and Next.js web apps reliably.",
    },
    {
      title: "CI/CD & Version Control",
      hanzi: "連繋",
      description:
        "Managing test repositories on GitHub, integrating automated E2E suites into pipelines, and conducting peer PR code reviews.",
    },
    {
      title: "Performance Under Pressure",
      hanzi: "負荷",
      description:
        "Engineering realistic load and stress testing models with k6 to uncover bottlenecks and verify responsiveness at scale.",
    },
    {
      title: "Security & Quality",
      hanzi: "守護",
      description:
        "Using Burp Suite and Chrome DevTools to intercept vulnerabilities while maintaining strict functional, smoke, and regression coverage.",
    },
  ] as ImpactArea[],
  details: [
    {
      label: "Current Role",
      hanzi: "職",
      value: "Quality Assurance Engineer at S.P. Madrid (Full-time)",
    },
    {
      label: "Education",
      hanzi: "学",
      value:
        "BS Computer Science, Virgen Milagrosa University Foundation (2022–2026 · Grade: 91.61)",
    },
    {
      label: "Core Focus",
      hanzi: "専",
      value: "Playwright (JS/TS), k6 Load Testing, Burp Suite & Front End Dev",
    },
    {
      label: "Location",
      hanzi: "地",
      value: "Binmaley, Ilocos Region · Parañaque, NCR, Philippines",
    },
    {
      label: "Availability",
      hanzi: "志",
      value: "Open to opportunities (Remote · On-site · Hybrid)",
    },
  ],
};

export const EXPERIENCES: ExperienceEntry[] = [
  {
    id: "sp-madrid",
    role: "Quality Assurance Engineer",
    company: "S.P. Madrid",
    companyUrl: "https://www.linkedin.com/company/98774557/",
    employmentType: "Full-time",
    period: "JUL 2026 – PRESENT",
    location: "Parañaque, National Capital Region, Philippines · On-site",
    hanziStamp: "現職",
    summary:
      "Ensuring production reliability, security, and scalability across modern web systems through automated end-to-end testing, load modeling, and CI/CD quality gates.",
    highlights: [
      "Architect framework-agnostic E2E, smoke, and regression automation suites with Playwright in JavaScript and TypeScript.",
      "Engineer k6 load and stress tests to pinpoint system bottlenecks and validate responsiveness under production traffic.",
      "Perform security testing and diagnostics using Burp Suite and Chrome DevTools, alongside GitHub pull request peer code reviews.",
    ],
    skills: [
      "Playwright",
      "TypeScript",
      "JavaScript",
      "k6 Load Testing",
      "Burp Suite",
      "Smoke Testing",
      "Security Testing",
      "CI/CD",
    ],
  },
  {
    id: "makerspace-innovhub",
    role: "Web Developer",
    company: "Makerspace Innovhub OPC",
    companyUrl: "https://www.linkedin.com/company/105659532/",
    employmentType: "Internship",
    period: "MAY 2025 – JUL 2025",
    location: "Mapandan, Ilocos Region, Philippines · On-site",
    hanziStamp: "修練",
    summary:
      "Built decentralized Web3 applications and represented Makerspace Innovhub across regional, national, and global blockchain hackathons.",
    highlights: [
      "Won 1st runner up at Makerspace Innovhub's internal hackathon and advanced as a Top 10 finalist at Philippine Blockchain Week (PBW).",
      "Developed and deployed Hackatour, a blockchain-powered gamified tourism web app using React and Motoko on the Internet Computer Protocol (ICP), gaining hands-on experience with Web3, smart contract logic, and full-stack decentralized architecture.",
      "Represented the company in national and international hackathons, advancing to final pitching rounds and SEA regional stages, competing against 60+ teams nationally and 11,000+ participants globally.",
    ],
    skills: [
      "React",
      "Motoko",
      "Web3",
      "Internet Computer (ICP)",
      "Web Development",
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "qa-automation",
    legend: "PRIMARY",
    hanzi: "試",
    title: "QA & Automation",
    subtitle: "E2E automation frameworks & performance engineering",
    items: [
      {
        name: "Playwright",
        iconKey: "playwright",
        detail: "Framework-agnostic E2E suites in JS & TS",
      },
      {
        name: "k6 Load Testing",
        iconKey: "k6",
        detail: "Load, stress & bottleneck performance modeling",
      },
      {
        name: "TypeScript",
        iconClass: "devicon-typescript-plain colored",
        detail: "Strongly typed test architecture & web apps",
      },
      {
        name: "Manual & Regression QA",
        iconKey: "security",
        detail: "E2E, functional, smoke & cross-browser precision",
      },
    ],
  },
  {
    id: "security-cicd",
    legend: "SHIELD",
    hanzi: "盾",
    title: "Security & CI/CD",
    subtitle: "Vulnerability interception & pipeline discipline",
    items: [
      {
        name: "Burp Suite",
        iconKey: "burp",
        detail: "Request interception & security testing",
      },
      {
        name: "Chrome DevTools",
        iconKey: "devtools",
        detail: "Network profiling, DOM & runtime diagnostics",
      },
      {
        name: "GitHub & CI/CD",
        iconKey: "github",
        detail: "Pipeline integration, repos & peer PR reviews",
      },
      {
        name: "Information Security",
        iconKey: "security",
        detail: "BSP & Security Policies compliance practices",
      },
    ],
  },
  {
    id: "frontend",
    legend: "CRAFT",
    hanzi: "前",
    title: "Front End & Web3",
    subtitle: "Production UI engineering & decentralized apps",
    items: [
      {
        name: "React",
        iconClass: "devicon-react-original colored",
        detail: "Component SPAs, hooks & interactive motion",
      },
      {
        name: "JavaScript",
        iconClass: "devicon-javascript-plain colored",
        detail: "ES2022+, async workflows & DOM engineering",
      },
      {
        name: "HTML5 & CSS3",
        iconClass: "devicon-html5-plain colored",
        detail: "Semantic markup, Tailwind CSS & responsive UI",
      },
      {
        name: "Motoko / ICP Web3",
        iconKey: "code",
        detail: "Canister smart contracts & full-stack dApps",
      },
    ],
  },
  {
    id: "backend-infra",
    legend: "FOUNDATION",
    hanzi: "器",
    title: "Back End & Cloud",
    subtitle: "Languages, relational databases & deployment",
    items: [
      {
        name: "PHP & Python",
        iconClass: "devicon-php-plain colored",
        detail: "Server-side web backends & automation scripts",
      },
      {
        name: "C & Java",
        iconClass: "devicon-java-plain colored",
        detail: "Data structures, algorithms & OOP foundations",
      },
      {
        name: "MySQL & TiDB Cloud",
        iconClass: "devicon-mysql-plain colored",
        detail: "Relational modeling & cloud database ops",
      },
      {
        name: "Docker & Render",
        iconClass: "devicon-docker-plain colored",
        detail: "Containerized builds & cloud hosting",
      },
    ],
  },
];

export const THESIS = {
  period: "PRODUCTION — FEB 2026 – APR 2026",
  title: "Grave Finder and Management System",
  description:
    "A web application that helps families locate where their loved ones are buried using an interactive 2D map, removing the guesswork of searching crowded cemetery grounds in person. The system also gives administrators full management tools for plot records and burial data.",
  mapImage: {
    src: "image/map.png",
    alt: "Grave Finder and Management System map screenshot",
    caption:
      "Grave Finder and Management System — 2D public map view (Zones A–E)",
  },
  zones: [
    {
      id: "A",
      label: "Zone A",
      color: "#86efac",
      xPercent: 18,
      yPercent: 76,
      summary: "South-west entrance plots with direct pathway navigation.",
    },
    {
      id: "B",
      label: "Zone B",
      color: "#7dd3fc",
      xPercent: 85,
      yPercent: 62,
      summary: "East-side clustered memorial blocks with real-time slot status.",
    },
    {
      id: "C",
      label: "Zone C",
      color: "#f0abfc",
      xPercent: 18,
      yPercent: 34,
      summary:
        "West wing dense multi-aisle burial rows indexed for instant search.",
    },
    {
      id: "D",
      label: "Zone D",
      color: "#fed7aa",
      xPercent: 85,
      yPercent: 21,
      summary: "North-east section plots managed via administrator record panels.",
    },
    {
      id: "E",
      label: "Zone E",
      color: "#fef08a",
      xPercent: 18,
      yPercent: 8,
      summary: "Upper perimeter plots with compass-aligned directional markers.",
    },
  ] as ThesisZone[],
  features: [
    {
      title: "Public Grave Locator",
      description:
        "Visual 2D map so visitors can find a grave's exact location without staff assistance.",
    },
    {
      title: "Admin Management",
      description:
        "Tools for managing plot records, burial information, and cemetery data.",
    },
    {
      title: "Cloud Deployment",
      description:
        "Front end and back end hosted on Render; MySQL database deployed on TiDB Cloud.",
    },
  ],
  stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Docker"],
};

export const ACHIEVEMENTS: AchievementEntry[] = [
  {
    id: "blockchain-workshop",
    date: "MAY 13–16, 2025",
    hanziRank: "弐位",
    title: "Fullstack Blockchain Development Workshop",
    location: "Makerspace Innovhub OPC, Mapandan",
    role: "Full Stack Developer",
    badge: "2nd Place (1st Runner Up)",
    description:
      'Built with ICP and Motoko and placed 2nd (1st Runner Up), qualifying for Philippine Blockchain Week. This workshop is where "Hackatour" originated — a blockchain-powered gamified tourism web app where users scan QR codes at tourist sites around Pangasinan to earn points exchangeable for prizes.',
    photos: [
      {
        src: "images/1 (5).jpg",
        alt: "Fullstack Blockchain Development Workshop photo 1",
        caption:
          "Fullstack Blockchain Development Workshop — May 13–16, 2025 — Full Stack Developer, 2nd Place",
      },
      {
        src: "images/1 (4).jpg",
        alt: "Fullstack Blockchain Development Workshop photo 2",
        caption:
          "Fullstack Blockchain Development Workshop — May 13–16, 2025 — Full Stack Developer, 2nd Place",
      },
    ],
  },
  {
    id: "ithink-hackathon",
    date: "JUN 10–11, 2025",
    hanziRank: "十傑",
    title: "iThink Hackathon — Philippine Blockchain Week 2025",
    location: "SMX Convention Center, Manila",
    role: "Front End Developer",
    badge: "Top 10 Finalist (50+ Teams)",
    description:
      'Presented "Hackatour," built with React and Motoko on ICP, designed to make local tours more fun and engaging. Finished as a Top 10 finalist out of 50+ teams nationally and qualified for the National Round.',
    highlight: "Top 10 finalist out of 50+ teams",
    photos: [
      {
        src: "images/1 (6).jpg",
        alt: "iThink Hackathon photo 1",
        caption:
          "iThink Hackathon, Philippine Blockchain Week 2025 — SMX Convention Center, Manila — Top 10 of 50 teams",
      },
      {
        src: "images/1 (7).jpg",
        alt: "iThink Hackathon photo 2",
        caption:
          "iThink Hackathon, Philippine Blockchain Week 2025 — SMX Convention Center, Manila — Top 10 of 50 teams",
      },
      {
        src: "images/2.jpg",
        alt: "iThink Hackathon photo 3",
        caption:
          "iThink Hackathon, Philippine Blockchain Week 2025 — SMX Convention Center, Manila — Top 10 of 50 teams",
      },
    ],
  },
  {
    id: "wchl-2025",
    date: "JUL–OCT 2025",
    hanziRank: "天下",
    title: "World Computer Hacker League (WCHL)",
    role: "Team Representative, Philippines Qualification & SEA Regional Rounds",
    badge: "Top 15 Globally (11,774 Registrations)",
    description:
      'Presented "Hackatour" representing Makerspace Innovhub OPC and placed among the top 15 out of 11,774 registrations and 1,152 projects submitted globally, winning the Philippines qualification round and advancing to SEA regional pitching stages.',
    highlight: "top 15 out of 11,774 registrations",
    photos: [
      {
        src: "images/1 (1).jpg",
        alt: "World Computer Hacker League photo 1",
        caption:
          "World Computer Hacker League — Jul–Oct 2025 — Top 15 of 11,774 registrations globally",
      },
      {
        src: "images/1 (2).jpg",
        alt: "World Computer Hacker League photo 2",
        caption:
          "World Computer Hacker League — Jul–Oct 2025 — Top 15 of 11,774 registrations globally",
      },
      {
        src: "images/1 (3).jpg",
        alt: "World Computer Hacker League photo 3",
        caption:
          "World Computer Hacker League — Jul–Oct 2025 — Top 15 of 11,774 registrations globally",
      },
      {
        src: "image/fbss.png",
        alt: "ICP Manila official announcement of WCHL 2025 Top 15 Winners featuring Hackatour",
        caption:
          "Internet Computer Protocol - ICP Manila — Official Top 15 WCHL 2025 Qualification Round Winners (#15 Hackatour)",
      },
    ],
  },
  {
    id: "skills-olympics",
    date: "NOV 21, 2025",
    hanziRank: "挑戦",
    title: "IT 14th Skills Olympics",
    location: "University of Makati",
    badge: "NCR Web Dev Competitor",
    description:
      "Competed in the web development category using only HTML and CSS against major universities across the National Capital Region. Finished unranked, but gained valuable competitive experience.",
    photos: [
      {
        src: "images/1 (10).jpg",
        alt: "IT 14th Skills Olympics photo 1",
        caption: "IT 14th Skills Olympics — Nov 21, 2025 — University of Makati",
      },
      {
        src: "images/1 (11).jpg",
        alt: "IT 14th Skills Olympics photo 2",
        caption: "IT 14th Skills Olympics — Nov 21, 2025 — University of Makati",
      },
    ],
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: "cert-bsp-security-2026",
    title: "BSP and Security Policies Q3 2026",
    issuer: "S.P. Madrid",
    date: "Nov 2026",
    expires: "Expires Jan 2027",
    year: "2026",
    category: "INFOSEC",
    orientation: "landscape",
    credentialId: "0bddcdcdk6",
    credentialUrl: "https://learn.orgdev.center/certificates/0bddcdcdk6",
    associatedSkill: "Information Security",
    caption:
      "BSP and Security Policies Q3 2026 — S.P. Madrid (Issued Nov 2026 · Expires Jan 2027 · ID: 0bddcdcdk6)",
  },
  {
    id: "cert-leadership",
    title: "Leadership Award",
    issuer: "Virgen Milagrosa University Foundation, Inc.",
    date: "May 2026",
    year: "2026",
    category: "AWARD",
    image: "images/2 (2).jpg",
    orientation: "landscape",
    caption:
      "Leadership Award — Extension Coordinator, Council of Student Leaders (CSL), VMUF (May 21, 2026)",
  },
  {
    id: "cert-dict-cyber",
    title:
      "Cybersecurity — Staying Safe Online and Basic Graphic Designing using Canva and Mobile Video using CapCut",
    issuer: "DICT Pangasinan · 16-Hour Seminar & Workshop",
    date: "May 2026",
    year: "2026",
    category: "MULTIMEDIA",
    image: "images/2 (3).jpg",
    orientation: "landscape",
    caption:
      "DICT Pangasinan Two-Day Multimedia Seminar & Workshop — Cybersecurity, Canva & CapCut (May 15–16, 2026)",
  },
  {
    id: "cert-wchl",
    title: "World Computer Hacker League National Round",
    issuer: "Internet Computer · ICP Hubs Network",
    date: "August 2025",
    year: "2025",
    category: "HACKATHON",
    image: "images/1.jpg",
    orientation: "portrait",
    caption:
      "World Computer Hacker League 2025 National Round — Qualified Participant (Hackatour), Aug 29, 2025",
  },
  {
    id: "cert-ithink",
    title: "Top 10 Finalist of iThink Hackathon @ Philippine Blockchain Week",
    issuer: "ICP Philippines · DEVCON · SMX Manila",
    date: "July 2025",
    year: "2025",
    category: "FINALIST",
    image: "images/2 (1).jpg",
    orientation: "landscape",
    caption:
      "Certificate of Recognition — Top 10 Finalist of iThink Hackathon @ Philippine Blockchain Week 2025 (Hackatour)",
  },
  {
    id: "cert-blue-team",
    title: "Cyber Security Blue Teaming",
    issuer: "Makerspace Innovhub OPC · Pangasinan",
    date: "May 2025",
    year: "2025",
    category: "SECURITY",
    image: "images/1 (9).jpg",
    orientation: "landscape",
    caption:
      "Cybersecurity Blue Teaming: Your First Line of Defense Against Cyber Threats — Makerspace Innovhub OPC (May 26–30, 2025)",
  },
  {
    id: "cert-icp-workshop",
    title: "Fullstack Blockchain Development Workshop with ICP and Motoko",
    issuer: "Makerspace Innovhub OPC · 5-Day Bootcamp",
    date: "May 2025",
    year: "2025",
    category: "BLOCKCHAIN",
    image: "images/1 (8).jpg",
    orientation: "landscape",
    caption:
      "Fullstack Blockchain Development Workshop with ICP and Motoko — Makerspace Innovhub OPC (May 12–16, 2025)",
  },
];

export const CONTACTS: ContactChannel[] = [
  {
    label: "Email",
    hanzi: "文",
    display: "renniellomibao7@gmail.com",
    href: "mailto:renniellomibao7@gmail.com",
    copyValue: "renniellomibao7@gmail.com",
  },
  {
    label: "LinkedIn",
    hanzi: "縁",
    display: "linkedin.com/in/renniel-khervy-lomibao-4ba2a52a6",
    href: "https://www.linkedin.com/in/renniel-khervy-lomibao-4ba2a52a6/",
    external: true,
  },
  {
    label: "GitHub",
    hanzi: "剣",
    display: "github.com/Nyel75",
    href: "https://github.com/Nyel75",
    external: true,
  },
];

/**
 * ============================================================================
 * CENTRAL PORTFOLIO DATA — MABUSUBHANI — THE EXPERIENCE
 * ============================================================================
 * Every text block, link, academic stage, technical skill, project,
 * beyond-academics pillar, and gallery item is centralized here.
 *
 * HOW TO UPDATE LATER:
 * - Add your email, LinkedIn, GitHub, and resumePdf path in `profile`.
 * - Add exact tech stacks, GitHub repos, or live links to `projects`.
 * - Drop new gallery media into:
 *     /public/assets/gallery/certificates/
 *     /public/assets/gallery/achievements/
 *     /public/assets/gallery/team/
 *   and add entries to `galleryItems`.
 * - Personal portrait lives at /public/assets/portrait-*.webp and is rendered
 *   exclusively on the About page.
 * ============================================================================
 */

export type Palette = { from: string; via: string; to: string; accent: string };

/** Strictly preserved black, crimson, and purple atmospheric palettes. */
export const palettes = {
  crimson: { from: '#24060b', via: '#7a0f24', to: '#09070a', accent: '#ff3d5a' },
  violet: { from: '#140824', via: '#4b1c7a', to: '#07060c', accent: '#b98bff' },
  plum: { from: '#1f071a', via: '#6b1449', to: '#08060b', accent: '#f45b84' },
  amethyst: { from: '#11061e', via: '#3a1468', to: '#07070a', accent: '#a78bfa' },
  obsidianCrimson: { from: '#18050b', via: '#5a0b1b', to: '#07070a', accent: '#e5132b' },
  midnightViolet: { from: '#0f081a', via: '#52186e', to: '#07070a', accent: '#c084fc' },
} as const satisfies Record<string, Palette>;

export type PageId = 'about' | 'journey' | 'projects' | 'beyond-academics' | 'gallery' | 'connect';

export type PageConfig = {
  id: PageId;
  path: string;
  title: string;
  shortNav: string;
  episodeCode: string;
  glyph: string;
  meta: string;
  description: string;
  palette: Palette;
};

export const pages: PageConfig[] = [
  {
    id: 'about',
    path: '/about',
    title: 'About',
    shortNav: 'About',
    episodeCode: 'Section 01',
    glyph: 'M',
    meta: 'Profile & Introduction',
    description: 'Introduction, B.Tech CSE identity at MAHE Bengaluru, and core areas of focus.',
    palette: palettes.crimson,
  },
  {
    id: 'journey',
    path: '/journey',
    title: 'Academic & Technical Journey',
    shortNav: 'Academics',
    episodeCode: 'Section 02',
    glyph: 'CSE',
    meta: 'Education • Technical Stack',
    description: 'B.Tech Computer Science and Engineering progression and core technical capabilities.',
    palette: palettes.violet,
  },
  {
    id: 'projects',
    path: '/projects',
    title: 'Projects',
    shortNav: 'Projects',
    episodeCode: 'Section 03',
    glyph: '03',
    meta: 'StudyVerse • Axiom Map • B-Prism',
    description: 'Selected builds spanning 3D digital twins, research mapping, and investigative document systems.',
    palette: palettes.obsidianCrimson,
  },
  {
    id: 'beyond-academics',
    path: '/beyond-academics',
    title: 'Beyond Academics',
    shortNav: 'Beyond Academics',
    episodeCode: 'Section 04',
    glyph: '✦',
    meta: 'Initiative • Leadership • Markets',
    description: 'Entrepreneurial initiative, freelancing, Google Gemini campus ambassadorship, VSO, mutual funds & trading.',
    palette: palettes.plum,
  },
  {
    id: 'gallery',
    path: '/gallery',
    title: 'Gallery',
    shortNav: 'Gallery',
    episodeCode: 'Section 05',
    glyph: '◈',
    meta: 'Certificates • Achievements • Team',
    description: 'Curated visual archive of hackathon certificates, milestones, and team photographs.',
    palette: palettes.amethyst,
  },
  {
    id: 'connect',
    path: '/connect',
    title: 'Connect',
    shortNav: 'Connect',
    episodeCode: 'Section 06',
    glyph: '↗',
    meta: 'Collaborations • Reach Out',
    description: 'Direct channels for projects, initiatives, freelancing, and campus collaborations.',
    palette: palettes.midnightViolet,
  },
];

/* ----------------------------------------------------------------------------
 * 1. CORE PROFILE & BRANDING (Edit personal details & links here anytime)
 * -------------------------------------------------------------------------- */
export const profile = {
  fullName: 'D Mabusubhani',
  displayName: 'Mabusubhani',
  brandPrimary: 'MABUSUBHANI',
  brandTag: 'THE EXPERIENCE',
  originalLabel: 'MABUSUBHANI  ·  PORTFOLIO',
  degreeBadge: 'CSE',
  degree: 'B.Tech Computer Science & Engineering',
  institution: 'MAHE Bengaluru',
  institutionFull: 'Manipal Academy of Higher Education, Bengaluru',
  location: 'Bengaluru, India',
  role: 'B.Tech Computer Science & Engineering Student',
  tagline: ['B.Tech CSE', 'MAHE Bengaluru', 'Builder & Explorer'],
  intro:
    'A B.Tech Computer Science and Engineering student at MAHE Bengaluru building 3D collaborative worlds, research mapping tools, and integrated document systems — while exploring entrepreneurial initiatives, campus leadership, community service, writing (Kindle editions & articles), and financial markets.',
  aboutQuote:
    'Engineering meaningful software with curiosity and precision — bridging Computer Science, independent initiatives, writing, campus communities, and long-term market thinking.',
  /** Set your email address when ready (e.g., 'you@example.com'). */
  email: '',
  /** Verified profile links. */
  links: {
    linkedin: 'https://www.linkedin.com/in/d-mabusubhani-25a815371',
    github: 'https://github.com/Mabusubhani07',
    medium: 'https://medium.com/@01.mabhusubhani',
    instagram: '',
    twitter: '',
    website: '',
  },
  /** Place your PDF in /public/assets/ and set the path (e.g., '/assets/Mabusubhani_Resume.pdf'). */
  resumePdf: '',
  /** Personal portrait — displayed ONLY on the About page. */
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w',
    alt: 'Portrait of Mabusubhani',
  },
  quickFacts: [
    { label: 'Program', value: 'B.Tech — Computer Science & Engineering', sub: 'Undergraduate Degree' },
    { label: 'Institution', value: 'MAHE Bengaluru', sub: 'Manipal Academy of Higher Education' },
    { label: 'Campus Roles', value: 'Google Gemini Ambassador · VSO', sub: 'Leadership & Volunteering' },
    { label: 'Based In', value: 'Bengaluru, Karnataka', sub: 'India' },
  ],
  focusAreas: [
    'Computer Science & Engineering',
    '3D Digital Twins & Collaborative Systems',
    'Research & Document Systems',
    'Entrepreneurial Initiative',
    'Freelancing',
    'Google Gemini Campus Ambassador',
    'VSO Membership',
    'Writing (Kindle Editions & Medium)',
    'Mutual Funds & Trading',
  ],
  heroChips: [
    { text: 'B.Tech CSE', sub: 'Computer Science & Engineering', pos: 'left-[-6%] top-[20%]', depth: 1 },
    { text: 'MAHE Bengaluru', sub: 'Manipal Academy of Higher Education', pos: 'right-[-6%] top-[12%]', depth: -1 },
    { text: 'StudyVerse · Axiom Map · B-Prism', sub: 'Selected Builds', pos: 'right-[-4%] bottom-[22%]', depth: 0.6 },
  ],
};

/* ----------------------------------------------------------------------------
 * 2. ACADEMIC & TECHNICAL JOURNEY (Strictly Academics & Technical Only)
 * -------------------------------------------------------------------------- */
export type EducationEntry = {
  school: string;
  place: string;
  degree: string;
  period: string;
  highlights: string[];
};

export const education: EducationEntry[] = [
  {
    school: 'Manipal Academy of Higher Education (MAHE)',
    place: 'Bengaluru, Karnataka',
    degree: 'Bachelor of Technology — Computer Science and Engineering',
    period: 'Currently Pursuing',
    highlights: [
      'Pursuing undergraduate engineering studies in Computer Science and Engineering at MAHE Bengaluru.',
      'Building strong grounding across core computer science principles, algorithmic thinking, and practical software engineering.',
      'Actively participating in technical hackathons including HackSprint 24-Hour Hackathon, Adobe University Hackathon, and Powernext-AI.',
    ],
  },
];

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

export const seasons: Season[] = [
  {
    number: 1,
    title: 'Semester 1',
    period: 'B.Tech CSE · MAHE Bengaluru',
    synopsis: 'Foundational engineering semester at Manipal Academy of Higher Education, Bengaluru — establishing core computing and analytical habits.',
    episodes: [
      {
        code: '01 01',
        title: 'Engineering & Computing Foundations',
        description:
          'Started B.Tech in Computer Science and Engineering at MAHE Bengaluru, building core programming logic and problem-solving fundamentals.',
        tags: ['B.Tech CSE', 'MAHE Bengaluru', 'Foundations'],
        runtime: 'Semester 1',
        palette: palettes.crimson,
      },
      {
        code: '01 02',
        title: 'Structured Programming',
        description:
          'Developing clean coding practices, logical reasoning, and structured problem-solving workflows.',
        tags: ['Programming', 'Logic'],
        runtime: 'Semester 1',
        palette: palettes.violet,
      },
    ],
  },
  {
    number: 2,
    title: 'Semester 2',
    period: 'B.Tech CSE · MAHE Bengaluru',
    synopsis: 'Expanding core Computer Science fundamentals — moving into object-oriented design, data structures, and practical software building.',
    episodes: [
      {
        code: '02 01',
        title: 'Data Structures & OOPs',
        description:
          'Deepening core Computer Science understanding across Data Structures, Algorithms, and Object-Oriented Programming principles.',
        tags: ['DSA', 'OOPs', 'Core CS'],
        runtime: 'Semester 2',
        palette: palettes.plum,
      },
      {
        code: '02 02',
        title: 'Applied Software & Systems',
        description:
          'Translating core theory into interactive applications, 3D collaborative concepts, and structured research tools.',
        tags: ['Software Dev', 'Applied CSE'],
        runtime: 'Semester 2',
        palette: palettes.amethyst,
      },
    ],
  },
  {
    number: 3,
    title: 'Semester 3',
    period: 'B.Tech CSE · MAHE Bengaluru',
    synopsis: 'Advancing into core systems subjects — DBMS, Operating Systems, algorithms — alongside competitive university hackathons.',
    episodes: [
      {
        code: '03 01',
        title: 'DBMS & Operating Systems',
        description:
          'Building strong systems depth across Database Management Systems, Operating Systems, and core algorithmic problem solving.',
        tags: ['DBMS', 'Operating Systems', 'Algorithms'],
        runtime: 'Semester 3',
        palette: palettes.obsidianCrimson,
      },
      {
        code: '03 02',
        title: 'Adobe University Hackathon',
        description:
          'Participated in the Adobe University Hackathon organised by Adobe via Unstop, representing MAHE, Karnataka.',
        tags: ['Adobe', 'Unstop', 'Hackathon'],
        runtime: '9 Aug 2026',
        palette: palettes.violet,
      },
      {
        code: '03 03',
        title: 'HackSprint & Powernext-AI',
        description:
          'Competed with Team Lucid in the 24-hour HackSprint Hackathon (Commudle × MAHE) and Powernext-AI (MIT Bengaluru).',
        tags: ['Team Lucid', 'HackSprint', 'Powernext-AI'],
        runtime: '2026',
        palette: palettes.midnightViolet,
      },
    ],
  },
];

export type Skill = { name: string; mono: string; note?: string; detail?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

/** Purely technical & academic skill categories. */
export const skillCategories: SkillCategory[] = [
  {
    id: 'cs-core',
    title: 'CS Fundamentals',
    subtitle: 'Core Computer Science & Engineering subjects',
    skills: [
      { name: 'Data Structures & Algorithms', mono: 'DSA', detail: 'Core problem solving, data organization, and algorithmic efficiency.' },
      { name: 'DBMS', mono: 'DB', detail: 'Relational database design, SQL querying, normalization, and transactions.' },
      { name: 'Operating Systems', mono: 'OS', detail: 'Processes, threads, scheduling, memory management, and concurrency fundamentals.' },
      { name: 'OOPs', mono: 'OO', detail: 'Encapsulation, abstraction, inheritance, polymorphism, and modular design.' },
    ],
  },
  {
    id: 'software-dev',
    title: 'Software & Web',
    subtitle: 'Interactive interfaces and application development',
    skills: [
      { name: 'Application Design', mono: 'AD', detail: 'Structuring user-centered software for collaborative and research workflows.' },
      { name: '3D & Spatial Concepts', mono: '3D', detail: 'Applied in building collaborative digital twin study experiences.' },
      { name: 'Knowledge Mapping', mono: 'KM', detail: 'Structuring graphs, notes, and relationships for research-focused tools.' },
      { name: 'Document Workflows', mono: 'DW', detail: 'Organizing integrated documents and investigative review pipelines.' },
    ],
  },
  {
    id: 'ai-tooling',
    title: 'AI & Modern Tools',
    subtitle: 'Applied AI ecosystems and rapid prototyping',
    skills: [
      { name: 'AI Tooling & Workflows', mono: 'AI', detail: 'Integrating modern generative AI capabilities into technical projects.' },
      { name: 'Rapid Prototyping', mono: 'RP', detail: 'Shipping working prototypes in 24-hour hackathons like HackSprint and Powernext-AI.' },
      { name: 'Version Control', mono: 'VC', detail: 'Collaborative source control and iterative software delivery.' },
      { name: 'Technical Documentation', mono: 'TD', detail: 'Clear architecture framing and structured engineering notes.' },
    ],
  },
];

/* ----------------------------------------------------------------------------
 * 3. PROJECTS DATA (Strictly Projects Only)
 * -------------------------------------------------------------------------- */
export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  status: string;
  logline: string;
  stack: string[];
  highlights: string[];
  features: string[];
  metrics: Metric[];
  /** Add your public repository URL when ready (leave empty string to hide). */
  github?: string;
  /** Add a live demo URL when ready (leave empty string to hide). */
  liveUrl?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'studyverse',
    title: 'StudyVerse',
    year: 'Built',
    genre: '3D • Digital Twin • EdTech',
    status: 'Completed Build',
    logline:
      'A 3D collaborative study environment built inside a digital twin of a university, bringing students together for shared learning in a virtual campus.',
    stack: ['3D Environment', 'Digital Twin', 'Collaborative Study'],
    highlights: [
      'Creates an interactive 3D digital twin of a university tailored for collaborative student study sessions.',
      'Combines spatial virtual presence with focused peer collaboration so students can study together remotely.',
    ],
    features: [
      '3D digital twin representation of a university campus',
      'Collaborative virtual study spaces for students',
      'Designed for interactive peer learning experiences',
    ],
    metrics: [
      { value: '3D', label: 'Virtual campus experience' },
      { value: 'TWIN', label: 'University digital twin' },
      { value: 'BUILT', label: 'Completed project' },
    ],
    github: '',
    liveUrl: '',
    palette: palettes.crimson,
    motif: 'tenants',
  },
  {
    id: 'axiom-map',
    title: 'Axiom Map',
    year: 'Built',
    genre: 'Research • Knowledge Mapping',
    status: 'Completed Build',
    logline:
      'A dedicated tool built for research-related work — helping structure concepts, organize findings, and map connections clearly across study and inquiry.',
    stack: ['Research Workflows', 'Knowledge Mapping', 'Structured Exploration'],
    highlights: [
      'Designed specifically to support research-related workflows and structured visual mapping.',
      'Helps organize complex ideas, references, and findings into a clear, navigable structure.',
    ],
    features: [
      'Purpose-built for research organization and clarity',
      'Visual mapping of ideas, concepts, and references',
      'Streamlined workspace for academic and technical inquiry',
    ],
    metrics: [
      { value: 'MAP', label: 'Structured research view' },
      { value: 'R&D', label: 'Research-focused build' },
      { value: 'BUILT', label: 'Completed project' },
    ],
    github: '',
    liveUrl: '',
    palette: palettes.violet,
    motif: 'flow',
  },
  {
    id: 'b-prism',
    title: 'B-Prism',
    year: 'In Progress',
    genre: 'Documents • Investigation • Systems',
    status: 'Currently In Progress',
    logline:
      'An integrated documents and investigation-focused project currently in development, built to unify document handling and structured investigative analysis.',
    stack: ['Integrated Documents', 'Investigation Workflows', 'In Progress'],
    highlights: [
      'Currently in active development — bringing integrated document management together with investigation-oriented workflows.',
      'Structured to support deeper cross-document review, organization, and analytical clarity.',
    ],
    features: [
      'Unified handling of integrated documents',
      'Workflows tailored for investigation-related analysis',
      'Active development with expanding modular capabilities',
    ],
    metrics: [
      { value: 'WIP', label: 'In active development' },
      { value: 'DOCS', label: 'Integrated document layer' },
      { value: 'CASE', label: 'Investigation workflows' },
    ],
    github: '',
    liveUrl: '',
    palette: palettes.plum,
    motif: 'shield',
  },
];

/* ----------------------------------------------------------------------------
 * 4. BEYOND ACADEMICS DATA (Six Required Pillars — Strictly uses "Initiative")
 * -------------------------------------------------------------------------- */
export type BeyondCategory = 'all' | 'initiative-work' | 'campus-community' | 'writing' | 'finance-markets';

export type BeyondItem = {
  id: string;
  number: string;
  category: Exclude<BeyondCategory, 'all'>;
  categoryLabel: string;
  kicker: string;
  title: string;
  roleOrStatus: string;
  summary: string;
  highlights: string[];
  tags: string[];
  link?: string;
  linkLabel?: string;
  featured?: boolean;
  palette: Palette;
};

export const beyondCategories: { id: BeyondCategory; label: string }[] = [
  { id: 'all', label: 'All Pillars' },
  { id: 'initiative-work', label: 'Initiative & Freelancing' },
  { id: 'campus-community', label: 'Campus & VSO' },
  { id: 'writing', label: 'Writing & Publishing' },
  { id: 'finance-markets', label: 'Investing & Trading' },
];

export const beyondAcademics: BeyondItem[] = [
  {
    id: 'entrepreneurial-initiative',
    number: '01',
    category: 'initiative-work',
    categoryLabel: 'Initiative & Freelancing',
    kicker: 'Entrepreneurial Initiative',
    title: 'Independent Initiative',
    roleOrStatus: 'Builder & Initiator',
    summary:
      'An entrepreneurial initiative developed alongside B.Tech Computer Science and Engineering studies — focused on turning real-world observations into structured execution and tangible value.',
    highlights: [
      'Translating ideas into structured action through ownership, iteration, and strategic problem solving.',
      'Balancing product thinking, execution discipline, and continuous learning outside classroom boundaries.',
    ],
    tags: ['Initiative', 'Ownership', 'Strategy', 'Execution'],
    link: '',
    linkLabel: 'Explore Initiative',
    featured: true,
    palette: palettes.crimson,
  },
  {
    id: 'freelancing',
    number: '02',
    category: 'initiative-work',
    categoryLabel: 'Initiative & Freelancing',
    kicker: 'Independent Work',
    title: 'Freelancing',
    roleOrStatus: 'Independent Freelancer',
    summary:
      'Taking on independent projects and client work to apply technical and creative problem-solving skills in real-world scenarios and deliver reliable outcomes end-to-end.',
    highlights: [
      'Managing project scoping, communication, and execution independently.',
      'Turning practical client requirements into clean, dependable deliverables.',
    ],
    tags: ['Freelancing', 'Client Delivery', 'Problem Solving'],
    link: '',
    linkLabel: 'View Work',
    palette: palettes.obsidianCrimson,
  },
  {
    id: 'google-gemini-ambassador',
    number: '03',
    category: 'campus-community',
    categoryLabel: 'Campus & VSO',
    kicker: 'Campus Leadership',
    title: 'Google Gemini Campus Ambassador',
    roleOrStatus: 'MAHE Bengaluru',
    summary:
      'Representing the Google Gemini ecosystem on campus at MAHE Bengaluru — fostering student awareness around AI tools, practical workflows, and collaborative learning.',
    highlights: [
      'Connecting fellow students at MAHE Bengaluru with modern AI tools and practical learning workflows.',
      'Encouraging campus-wide curiosity and hands-on experimentation with the Google Gemini ecosystem.',
    ],
    tags: ['Google Gemini', 'Campus Ambassador', 'AI Community', 'MAHE Bengaluru'],
    link: '',
    linkLabel: 'Community Highlights',
    palette: palettes.violet,
  },
  {
    id: 'vso-membership',
    number: '04',
    category: 'campus-community',
    categoryLabel: 'Campus & VSO',
    kicker: 'Community Service',
    title: 'VSO Membership',
    roleOrStatus: 'Volunteer Services Organization',
    summary:
      'Active member of the Volunteer Services Organization (VSO), contributing energy and teamwork toward community outreach, campus volunteering, and social responsibility.',
    highlights: [
      'Participating in student-led volunteering drives, campus coordination, and community impact programs.',
      'Collaborating closely with peer volunteers to support meaningful social initiatives.',
    ],
    tags: ['VSO', 'Volunteering', 'Social Impact', 'Teamwork'],
    link: '',
    linkLabel: 'VSO Highlights',
    palette: palettes.amethyst,
  },
  {
    id: 'writing-publishing',
    number: '05',
    category: 'writing',
    categoryLabel: 'Writing & Publishing',
    kicker: 'Author & Writer',
    title: 'Kindle Editions & Medium Articles',
    roleOrStatus: 'Independent Author · Medium & Kindle',
    summary:
      'Writing Kindle editions and concise articles on Medium — distilling ideas, learnings, and perspectives into clear, readable pieces for curious readers.',
    highlights: [
      'Authoring Kindle editions and short-form articles across Medium.',
      'Turning observations from technology, independent initiatives, and everyday learning into structured writing.',
    ],
    tags: ['Kindle Editions', 'Medium Articles', 'Writing', 'Publishing'],
    link: 'https://medium.com/@01.mabhusubhani',
    linkLabel: 'Read on Medium',
    palette: palettes.crimson,
  },
  {
    id: 'mutual-fund-investing',
    number: '06',
    category: 'finance-markets',
    categoryLabel: 'Investing & Trading',
    kicker: 'Long-Term Wealth Thinking',
    title: 'Mutual Fund Investing',
    roleOrStatus: 'Personal Finance & Asset Allocation',
    summary:
      'Practicing disciplined mutual fund investing with a focus on long-term compounding, diversified asset allocation, and steady financial literacy.',
    highlights: [
      'Studying fund structures, diversification principles, and disciplined systematic investing habits.',
      'Building a long-horizon perspective on wealth creation alongside engineering studies.',
    ],
    tags: ['Mutual Funds', 'Compounding', 'Asset Allocation'],
    palette: palettes.plum,
  },
  {
    id: 'trading-interests',
    number: '07',
    category: 'finance-markets',
    categoryLabel: 'Investing & Trading',
    kicker: 'Financial Markets',
    title: 'Trading Interests',
    roleOrStatus: 'Market Structure & Risk Discipline',
    summary:
      'Active interest in financial markets and trading — studying market behavior, price structure, macroeconomic dynamics, and disciplined risk management.',
    highlights: [
      'Focusing on analytical discipline, risk awareness, and continuous observation of financial markets.',
      'Treating market study as an exercise in structured decision-making under uncertainty.',
    ],
    tags: ['Trading', 'Market Structure', 'Risk Management'],
    palette: palettes.midnightViolet,
  },
];

/* ----------------------------------------------------------------------------
 * 5. GALLERY DATA (Dedicated Categories: Certificates, Achievements, Team)
 * -------------------------------------------------------------------------- */
export type GalleryCategory = 'all' | 'certificates' | 'achievements' | 'team';

export type GalleryItem = {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  title: string;
  subtitle: string;
  date: string;
  description: string;
  /** Drop images into /public/assets/gallery/<category>/ and reference them here. */
  imageUrl?: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: string;
  verifyUrl?: string;
  palette: Palette;
};

export const galleryCategories: { id: GalleryCategory; label: string; description: string }[] = [
  { id: 'all', label: 'All', description: 'Uploaded certificates, achievements, and team photographs.' },
  { id: 'certificates', label: 'Certificates', description: 'Hackathon and technical participation certificates.' },
  { id: 'achievements', label: 'Achievements', description: 'Dedicated space for awards, honors, and achievement photographs.' },
  { id: 'team', label: 'Team Photographs', description: 'Snapshots with campus teams, MAHETHON volunteers, and peers at MAHE Bengaluru.' },
];

export const galleryItems: GalleryItem[] = [
  // --- CERTIFICATES ---
  {
    id: 'cert-hacksprint-2026',
    category: 'certificates',
    title: 'HackSprint 24-Hour Hackathon',
    subtitle: 'Commudle × MAHE · Team Lucid (MLH · Fluxor · Sarvam)',
    date: '17–18 Oct 2026',
    description:
      'Certificate of Participation presented to D Mabusubhani (Team Lucid) for successfully participating in the HackSprint 24-Hour Hackathon organized by Commudle in collaboration with MAHE.',
    imageUrl: '/assets/gallery/certificates/hacksprint-2026.webp',
    imageFit: 'contain',
    verifyUrl: '',
    palette: palettes.crimson,
  },
  {
    id: 'cert-adobe-hackathon',
    category: 'certificates',
    title: 'Adobe University Hackathon',
    subtitle: 'Adobe × Unstop · MAHE, Karnataka',
    date: '9 Aug 2026',
    description:
      'Certificate of Participation awarded to Mabu Subhani from Manipal Academy of Higher Education (MAHE), Karnataka for participating in the Adobe University Hackathon organised by Adobe.',
    imageUrl: '/assets/gallery/certificates/adobe-university-hackathon.webp',
    imageFit: 'contain',
    verifyUrl: '',
    palette: palettes.violet,
  },
  {
    id: 'cert-powernext-ai',
    category: 'certificates',
    title: 'Powernext-AI Hackathon',
    subtitle: 'MIT Bengaluru × Unstop · Team Lucid',
    date: 'MAHE Bengaluru',
    description:
      'Certificate of Participation certifying D Mabusubhani from Manipal Academy of Higher Education (MAHE), Karnataka as Team Lucid in Powernext-AI organised by Manipal Institute of Technology, Bengaluru.',
    imageUrl: '/assets/gallery/certificates/powernext-ai.webp',
    imageFit: 'contain',
    verifyUrl: '',
    palette: palettes.plum,
  },
  // --- TEAM PHOTOGRAPHS ---
  {
    id: 'team-mahethon-01',
    category: 'team',
    title: 'MAHETHON Event Team',
    subtitle: 'MAHE Bengaluru · Campus Crew',
    date: 'Team Photograph',
    description:
      'Night-time group photograph with the MAHETHON event crew at the campus booth — celebrating teamwork and community spirit at MAHE Bengaluru.',
    imageUrl: '/assets/gallery/team/mahethon-team-2.webp',
    imageFit: 'cover',
    imagePosition: '50% 45%',
    palette: palettes.crimson,
  },
  {
    id: 'team-mahethon-02',
    category: 'team',
    title: 'MAHETHON Booth Moments',
    subtitle: 'MAHE Bengaluru · Volunteer & Campus Squad',
    date: 'Team Photograph',
    description:
      'Behind-the-scenes team photograph with fellow MAHETHON volunteers and organizers gathered inside the event pavilion.',
    imageUrl: '/assets/gallery/team/mahethon-team-1.webp',
    imageFit: 'cover',
    imagePosition: '50% 72%',
    palette: palettes.violet,
  },
  {
    id: 'team-campus-auditorium',
    category: 'team',
    title: 'Auditorium Session with the Crew',
    subtitle: 'MAHE Bengaluru · Campus Peers',
    date: 'Team Photograph',
    description:
      'Group snapshot with friends and peers inside the auditorium at MAHE Bengaluru during a campus session.',
    imageUrl: '/assets/gallery/team/campus-auditorium-team.webp',
    imageFit: 'cover',
    imagePosition: '50% 62%',
    palette: palettes.plum,
  },
  // --- ACHIEVEMENTS: Drop photos into /public/assets/gallery/achievements/ and add entries here ---
];

/* ----------------------------------------------------------------------------
 * 6. PLAY INTRO REEL SLIDES (Triggered from About Hero)
 * -------------------------------------------------------------------------- */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Prologue',
    title: 'Mabusubhani',
    lines: ['B.Tech Computer Science and Engineering', 'MAHE Bengaluru'],
    chips: ['B.Tech CSE', 'MAHE Bengaluru'],
  },
  {
    kicker: 'Projects',
    title: 'Three Builds',
    lines: [
      'StudyVerse — 3D collaborative study in a university digital twin',
      'Axiom Map — structured mapping for research work',
      'B-Prism — integrated documents & investigation (In Progress)',
    ],
    chips: ['StudyVerse', 'Axiom Map', 'B-Prism'],
  },
  {
    kicker: 'Beyond Academics',
    title: 'Initiative & Work',
    lines: ['Building an independent entrepreneurial initiative', 'Delivering real-world solutions through freelancing'],
    chips: ['Initiative', 'Freelancing'],
  },
  {
    kicker: 'Campus & Community',
    title: 'Lead & Serve',
    lines: ['Google Gemini Campus Ambassador at MAHE Bengaluru', 'Member of the Volunteer Services Organization (VSO)'],
    chips: ['Google Gemini Ambassador', 'VSO Member'],
  },
  {
    kicker: 'Financial Perspective',
    title: 'Markets & Strategy',
    lines: ['Mutual fund investing for long-term compounding', 'Active interest in financial markets and trading discipline'],
    chips: ['Mutual Funds', 'Trading'],
  },
];

/* ----------------------------------------------------------------------------
 * 7. VIEWER PROFILES ("Who's viewing?" selector & navbar switcher)
 * -------------------------------------------------------------------------- */
export type ProfileId = 'mabusubhani' | 'recruiter' | 'developer' | 'collaborator';

export type ViewerProfile = {
  id: ProfileId;
  name: string;
  blurb: string;
  glyph: string;
  color: string;
  startPage: PageId;
  order: PageId[];
};

export const viewerProfiles: ViewerProfile[] = [
  {
    id: 'mabusubhani',
    name: 'Mabusubhani',
    blurb: 'Full portfolio, starting at About',
    glyph: 'M',
    color: '#e5132b',
    startPage: 'about',
    order: ['about', 'journey', 'projects', 'beyond-academics', 'gallery', 'connect'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Academics, skills & projects first',
    glyph: 'R',
    color: '#9333ea',
    startPage: 'journey',
    order: ['journey', 'projects', 'about', 'gallery', 'beyond-academics', 'connect'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'StudyVerse, Axiom Map & B-Prism first',
    glyph: '</>',
    color: '#ff3d5a',
    startPage: 'projects',
    order: ['projects', 'journey', 'beyond-academics', 'about', 'gallery', 'connect'],
  },
  {
    id: 'collaborator',
    name: 'Collaborator',
    blurb: 'Initiative, campus roles & connect first',
    glyph: '✦',
    color: '#7c3aed',
    startPage: 'beyond-academics',
    order: ['beyond-academics', 'gallery', 'connect', 'projects', 'about', 'journey'],
  },
];

/* ----------------------------------------------------------------------------
 * 8. CONNECT PAGE TOPICS
 * -------------------------------------------------------------------------- */
export const connectTopics = [
  'Initiative Collaboration',
  'Freelancing Inquiry',
  'Google Gemini / Campus Event',
  'Technical Project',
  'General Connect',
] as const;

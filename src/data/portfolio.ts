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
    glyph: '04',
    meta: 'MAAB Tech Studio • AxiomMap • StudyVerse • B-Prism',
    description: 'Live web platforms, 3D digital twins, research mapping, and investigative document systems.',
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
  displayName: 'D Mabusubhani',
  brandPrimary: 'D MABUSUBHANI',
  brandTag: 'THE EXPERIENCE',
  originalLabel: 'MABUSUBHANI  ·  PORTFOLIO',
  degreeBadge: "CSE '29",
  degree: 'B.Tech Computer Science & Engineering',
  batch: '2025 – 2029',
  institution: 'MAHE Bengaluru',
  institutionShort: 'MAHE BLRU',
  institutionFull: 'Manipal Academy of Higher Education, Bengaluru',
  location: 'Bengaluru, India',
  role: "B.Tech CSE '29 · MAHE BLRU",
  tagline: ['RAG Systems', 'Generative AI', 'Web Dev', 'DSA in Java'],
  intro:
    'Building 3D digital twins, Generative AI & RAG systems, and research tools with Java, JavaScript, and SQL — alongside an agri-tech initiative, Kindle & Medium writing, and financial markets.',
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
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: '3D studio portrait of Mabusubhani',
  },
  quickFacts: [
    { label: 'Program', value: 'B.Tech — Computer Science & Engineering', sub: 'Class of 2029' },
    { label: 'Institution', value: 'MAHE BLRU', sub: 'Manipal Academy of Higher Education' },
    { label: 'Focus', value: 'Software & Systems Building', sub: 'MAAB Tech Studio · AxiomMap · StudyVerse' },
    { label: 'Based In', value: 'Bengaluru, Karnataka', sub: 'India' },
  ],
  focusAreas: [
    'System Architecture',
    '3D Digital Twins',
    'Research Tooling',
    'AI Workflows',
    'Kindle & Medium Writing',
    'Financial Markets',
  ],
  heroChips: [
    { text: 'Independent Initiative', sub: 'MCA · NSWS Approval', pos: 'left-[-12%] top-[24%]', depth: 1 },
    { text: 'Google Gemini', sub: 'Campus Ambassador', pos: 'right-[-10%] top-[4%]', depth: -1 },
    { text: 'StudyVerse · Axiom Map · B-Prism', sub: 'Selected Builds', pos: 'right-[-8%] bottom-[20%]', depth: 0.6 },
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
    period: '2025 – 2029 (Batch of 2029)',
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
    synopsis: 'Started programming in C, built core logic, and began exploring Computer Science at MAHE Bengaluru.',
    episodes: [
      {
        code: '01 01',
        title: 'Programming in C',
        description:
          'Started my coding journey with C — mastering syntax, pointers, loops, functions, and core algorithmic thinking.',
        tags: ['C Programming', 'Logic', 'Foundations'],
        runtime: 'Semester 1',
        palette: palettes.crimson,
      },
      {
        code: '01 02',
        title: 'Exploring Computer Science',
        description:
          'Explored core engineering coursework, campus tech culture, and how software systems work under the hood.',
        tags: ['B.Tech CSE', 'MAHE Bengaluru', 'Exploration'],
        runtime: 'Semester 1',
        palette: palettes.violet,
      },
    ],
  },
  {
    number: 2,
    title: 'Semester 2',
    period: 'B.Tech CSE · MAHE Bengaluru',
    synopsis: 'Learned Object-Oriented Programming (OOPs) and sharpened problem-solving and code design.',
    episodes: [
      {
        code: '02 01',
        title: 'Object-Oriented Programming',
        description:
          'Learned OOPs principles — classes, encapsulation, inheritance, polymorphism, and modular software design.',
        tags: ['OOPs', 'Modular Design', 'Core CS'],
        runtime: 'Semester 2',
        palette: palettes.plum,
      },
      {
        code: '02 02',
        title: 'DSA & Hands-On Building',
        description:
          'Applied Data Structures and structured logic to move from classroom exercises to real interactive builds.',
        tags: ['DSA', 'Problem Solving', 'Building'],
        runtime: 'Semester 2',
        palette: palettes.amethyst,
      },
    ],
  },
  {
    number: 3,
    title: 'Semester 3',
    period: 'B.Tech CSE · MAHE Bengaluru',
    synopsis: 'Learned Operating Systems and SQL alongside building under pressure in major hackathons.',
    episodes: [
      {
        code: '03 01',
        title: 'Operating Systems',
        description:
          'Studied processes, threads, CPU scheduling, deadlocks, memory management, and system-level fundamentals.',
        tags: ['Operating Systems', 'Systems', 'Concurrency'],
        runtime: 'Semester 3',
        palette: palettes.obsidianCrimson,
      },
      {
        code: '03 02',
        title: 'SQL & Databases',
        description:
          'Learned SQL and DBMS — relational schemas, joins, queries, normalization, and structured data management.',
        tags: ['SQL', 'DBMS', 'Databases'],
        runtime: 'Semester 3',
        palette: palettes.violet,
      },
      {
        code: '03 03',
        title: 'Hackathons & Sprints',
        description:
          'Competed in Adobe University Hackathon, HackSprint 24-Hour Hackathon, and Powernext-AI with Team Lucid.',
        tags: ['Adobe', 'HackSprint', 'Powernext-AI'],
        runtime: '2026',
        palette: palettes.midnightViolet,
      },
    ],
  },
];

export type Skill = { name: string; mono: string; note?: string; detail?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

/** Purely technical & academic skill categories with concrete, recognizable technologies. */
export const skillCategories: SkillCategory[] = [
  {
    id: 'cs-core',
    title: 'CS Fundamentals',
    subtitle: 'Core Computer Science & Engineering subjects',
    skills: [
      { name: 'DSA in Java', mono: 'DSA', note: 'Java', detail: 'Data Structures & Algorithms solved and implemented in Java.' },
      { name: 'DBMS', mono: 'DB', detail: 'Relational database modeling, normalization, indexing, and transactions.' },
      { name: 'Operating Systems', mono: 'OS', detail: 'Processes, threads, CPU scheduling, deadlocks, and memory management.' },
      { name: 'OOPs', mono: 'OO', detail: 'Encapsulation, abstraction, inheritance, polymorphism, and modular design.' },
    ],
  },
  {
    id: 'web-languages',
    title: 'Web & Languages',
    subtitle: 'Programming languages, frontend & databases',
    skills: [
      { name: 'Java', mono: 'Jv', note: 'DSA', detail: 'Primary language for Data Structures, Algorithms, and OOPs.' },
      { name: 'C', mono: 'C', detail: 'Foundational programming, pointers, memory concepts, and core logic.' },
      { name: 'HTML', mono: 'HT', detail: 'Semantic document structure and accessible web foundations.' },
      { name: 'CSS', mono: 'CS', detail: 'Responsive layouts, Flexbox/Grid, and modern UI styling.' },
      { name: 'JavaScript', mono: 'JS', detail: 'Interactive frontend engineering and dynamic web applications.' },
      { name: 'SQL', mono: 'SQ', detail: 'Relational queries, joins, schemas, and structured data management.' },
    ],
  },
  {
    id: 'ai-3d',
    title: 'AI & 3D Systems',
    subtitle: 'Generative AI, RAG architectures & 3D web',
    skills: [
      { name: 'Generative AI', mono: 'AI', detail: 'LLM workflows, prompt engineering, and modern AI ecosystems.' },
      { name: 'RAG Systems', mono: 'RG', detail: 'Retrieval-Augmented Generation for grounded document & research analysis.' },
      { name: '3D & Digital Twins', mono: '3D', detail: 'Interactive 3D virtual campus environments and spatial collaboration (StudyVerse).' },
      { name: 'Git & GitHub', mono: 'GT', detail: 'Version control, branching, and collaborative hackathon development.' },
    ],
  },
];

/* ----------------------------------------------------------------------------
 * 3. PROJECTS DATA (Strictly Projects Only)
 * -------------------------------------------------------------------------- */
export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  /** Card badge & modal label override (defaults to 'PROJECT'; e.g. 'STUDIO' for MAAB Tech Studio). */
  kind?: 'PROJECT' | 'STUDIO';
  title: string;
  year: string;
  genre: string;
  status: string;
  logline: string;
  stack: string[];
  highlights: string[];
  features: string[];
  metrics: Metric[];
  /** Optional first-page preview screenshot displayed on the card and modal billboard. */
  previewImage?: string;
  /** Add your public repository URL when ready (leave empty string to hide). */
  github?: string;
  /** Add a live demo URL when ready (leave empty string to hide). */
  liveUrl?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'maab-tech-studio',
    kind: 'STUDIO',
    title: 'MAAB Tech Studio',
    year: 'Live',
    genre: 'Creative Studio • Visuals • Motion',
    status: 'Live Creative & Tech Studio',
    logline:
      'A creative studio bringing words, visuals, and motion together to turn imagination into experience — crafting stories and digital work that stay.',
    stack: ['Creative Studio', 'Words & Visuals', 'Motion', 'Web Experience'],
    highlights: [
      'MAAB Tech Studio — turning imagination into experience by uniting words, visuals, and motion into memorable digital stories.',
      'Dedicated studio showcase spanning Services, Our Work, Process, Samples, and direct client project collaboration.',
    ],
    features: [
      'Words, visuals, and motion crafted into cohesive studio experiences',
      'End-to-end showcase across Services, Work, Process, and Samples',
      'Live studio web presence deployed on Vercel',
    ],
    metrics: [
      { value: 'STUDIO', label: 'MAAB Tech Studio' },
      { value: 'LIVE', label: 'Deployed on Vercel' },
      { value: 'CREATE', label: 'Words · Visuals · Motion' },
    ],
    previewImage: '/assets/projects/maabtechstudio.webp',
    github: '',
    liveUrl: 'https://maabtechstudio.vercel.app',
    palette: palettes.crimson,
    motif: 'shield',
  },
  {
    id: 'axiom-map',
    title: 'AxiomMap',
    year: 'Live',
    genre: 'Research Engine • File Vault • Mapping',
    status: 'Deployed on Vercel',
    logline:
      'A private members-only research platform uniting a research engine, isolated file vault, structured projects, and notes inside one workspace.',
    stack: ['Research Engine', 'Private File Vault', 'Knowledge Mapping', 'Vercel'],
    highlights: [
      'Built and deployed AxiomMap — a protected private research platform with isolated per-account storage for projects, files, and notes.',
      'Combines a research engine with structured visual mapping and private document organization for focused inquiry.',
    ],
    features: [
      'Integrated research engine & knowledge mapping workspace',
      'Protected private file vault with isolated per-account storage',
      'Dedicated projects & structured research notes management',
    ],
    metrics: [
      { value: 'LIVE', label: 'Deployed on Vercel' },
      { value: 'VAULT', label: 'Isolated files, projects & notes' },
      { value: 'R&D', label: 'Research engine platform' },
    ],
    previewImage: '/assets/projects/axiommap.webp',
    github: '',
    liveUrl: 'https://axiommap.vercel.app',
    palette: palettes.violet,
    motif: 'flow',
  },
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
    previewImage: '/assets/projects/studyverse.webp',
    github: '',
    liveUrl: '',
    palette: palettes.obsidianCrimson,
    motif: 'tenants',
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
    previewImage: '/assets/projects/b-prism.webp',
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
  /** Authentic documentary photograph for the card & modal backdrop. */
  imageUrl?: string;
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
    kicker: 'Agri-Tech Initiative',
    title: 'Agri-Tech Initiative',
    roleOrStatus: 'Under Approval · Ministry of Corporate Affairs (MCA · NSWS)',
    summary:
      'An agri-tech initiative focused on bringing practical technology and social development impact to agriculture and farming communities — currently under approval with the Ministry of Corporate Affairs (MCA) through the National Single Window System (NSWS).',
    highlights: [
      'Currently undergoing formal approval with the Ministry of Corporate Affairs (MCA) via the National Single Window System (NSWS).',
      'Focused on agri-tech innovation and grassroots social development — applying structured technology toward sustainable agricultural and community impact.',
    ],
    tags: ['Agri-Tech', 'Initiative', 'MCA · NSWS', 'Social Development'],
    imageUrl: '/assets/beyond/agritech.webp',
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
    imageUrl: '/assets/beyond/freelancing.webp',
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
    imageUrl: '/assets/beyond/gemini.webp',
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
    imageUrl: '/assets/beyond/vso.webp',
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
    imageUrl: '/assets/beyond/writing.webp',
    link: 'https://medium.com/@01.mabhusubhani',
    linkLabel: 'Read on Medium',
    palette: palettes.crimson,
  },
  {
    id: 'investing-trading',
    number: '06',
    category: 'finance-markets',
    categoryLabel: 'Investing & Trading',
    kicker: 'Financial Markets & Wealth',
    title: 'Mutual Fund Investing & Trading',
    roleOrStatus: 'Long-Term Investing · Market Structure · Risk Discipline',
    summary:
      'Combining disciplined mutual fund investing for long-term compounding and diversified asset allocation with an active interest in financial markets, price structure, macroeconomic dynamics, and risk management.',
    highlights: [
      'Practicing disciplined mutual fund investing with a focus on systematic allocation, diversification, and long-term compounding.',
      'Actively studying financial markets, price structure, macroeconomic trends, and structured risk management under uncertainty.',
    ],
    tags: ['Mutual Funds', 'Trading', 'Asset Allocation', 'Risk Management'],
    imageUrl: '/assets/beyond/markets.webp',
    palette: palettes.plum,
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
    title: 'Selected Builds',
    lines: [
      'MAAB Tech Studio — live studio platform on Vercel',
      'AxiomMap — private research engine, file vault & notes',
      'StudyVerse & B-Prism — 3D digital twin & investigation systems',
    ],
    chips: ['MAAB Tech Studio', 'AxiomMap', 'StudyVerse', 'B-Prism'],
  },
  {
    kicker: 'Beyond Academics',
    title: 'Agri-Tech & Work',
    lines: ['Building an Agri-Tech Initiative (under MCA · NSWS approval)', 'Delivering real-world solutions through freelancing'],
    chips: ['Agri-Tech Initiative', 'Freelancing'],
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
    blurb: 'MAAB Tech Studio, AxiomMap & StudyVerse first',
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
  'Writing & Articles',
  'General Connect',
] as const;

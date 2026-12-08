// Every fact here comes from the owner's CV (CV_GHANIYUL AMRI CAULAVA.pdf), his PDF portfolio
// (PORTOFOLIO_GHANIYUL AMRI CAULAVA.pdf) or his LinkedIn honours list. Nothing is invented.

export const person = {
  name: 'Ghaniyul Amri Caulava',
  shortName: 'Ghaniyul',
  initials: 'GA',
  email: 'ghanivivo123@gmail.com',
  github: { label: 'github.com/ghaniyul', href: 'https://github.com/ghaniyul' },
  linkedin: { label: 'linkedin.com/in/ghaniyul', href: 'https://linkedin.com/in/ghaniyul' },
  resume: '/resume/Ghaniyul-Amri-Caulava-CV.pdf',
  heroFacts: ['Bandung, Indonesia', 'Informatics Engineering, ITB', 'Full-stack web and systems'],
}

// Four stops, all on this one page. "About Me" covers everything from About to What I Can Do.
export const nav = [
  { id: 'home', label: 'Home', sections: ['home'] },
  { id: 'about', label: 'About Me', sections: ['about', 'achievements', 'skills', 'services'] },
  { id: 'projects', label: 'Projects', sections: ['projects'] },
  { id: 'contact', label: 'Contact', sections: ['contact'] },
]

export const about = {
  headlines: ['Informatics at ITB.', 'Full-stack web builder.', 'Where IT meets physics.', 'Olympiad science tutor.'],
  stats: [
    { label: 'Projects', value: '6' },
    { label: 'Awards', value: '5' },
    { label: 'At ITB since', value: '2025' },
  ],
  bio: [
    'I study Informatics Engineering at Institut Teknologi Bandung, and I am drawn to problems where computation meets the physical world. Most of what I build is full-stack web: PostgreSQL schemas with row-level security, transactions that stop stock from being sold twice, and the React screens on top.',
    'I also helped write a 32-bit x86 operating system from scratch, because I wanted to see what runs underneath all of it. Deep algorithms are fun, so I keep myself honest with structured workflows, Git and open team communication. Outside class I tutor olympiad students and volunteer, because giving back matters to me.',
  ],
  currently: [
    { icon: 'build', title: 'Building', text: 'ITBELI, a campus marketplace' },
    { icon: 'explore', title: 'Exploring', text: 'The AI path at GDGoC ITB' },
    { icon: 'teach', title: 'Teaching', text: 'OSN science at Pakar Belia' },
  ],
  traits: ['Disciplined', 'Consistent learner', 'Structured workflow', 'Team communicator', 'Gives back'],
}

export const education = [
  {
    school: 'Institut Teknologi Bandung',
    degree: 'Bachelor of Engineering, Informatics Engineering',
    period: 'Jul 2025 to present',
    place: 'Bandung',
    current: true,
  },
  {
    school: 'SMA Taruna Nusantara',
    degree: 'Senior High School',
    period: 'Graduated May 2025',
    place: 'Magelang',
    current: false,
  },
]

export const achievements = [
  {
    id: 'logicodix',
    scope: 'National',
    kind: 'Hackathon',
    rank: 'Finalist',
    title: 'Logicodix Hackathon 2026',
    description:
      'Finalist (Top 8) in the Web category of the LOGICODIX 2026 Hackathon, under the Local MSME and Creative Economy subtheme. Our team, Team Cumlaude, built PanenPasti, a harvest pre-order platform that connects chili farmers in Garut with culinary MSMEs in Bandung. Restaurants order before harvest and the system matches them with farmers whose harvest dates fit. Price predictions based on Bank Indonesia data help farmers set fair prices, and farmers can post a harvest by typing one chat-style sentence that the AI turns into a listing.',
    meta: [
      { label: 'Organizer', value: 'Faculty of Engineering, UNESA' },
      { label: 'Date', value: 'Nov 2026' },
      { label: 'Project', value: 'PanenPasti' },
    ],
    tags: ['Next.js', 'Supabase', 'DeepSeek'],
    team: 'With Dhanes, Axeleon and Malik',
    certificate: null,
  },
  {
    id: 'gearup',
    scope: 'National',
    kind: 'Business plan',
    rank: '5th Place',
    title: 'Gear Up Business Plan Competition',
    description:
      'Won 5th place in the Business Plan Competition held by the Faculty of Engineering, Universitas Negeri Surabaya (UNESA). Our team built Rentani, an Android marketplace where rice farmers in Sukoharjo rent nearby farm machinery and book an operator in the same order, with payment held by a licensed provider until the job is done.',
    meta: [
      { label: 'Organizer', value: 'Faculty of Engineering, UNESA' },
      { label: 'Date', value: 'Nov 2026' },
      { label: 'Project', value: 'Rentani' },
    ],
    tags: ['AgriTech', 'Marketplace', 'Business plan'],
    team: 'With Callista Aditia',
    certificate: {
      src: '/img/certs/gearup.webp',
      width: 1600,
      height: 1131,
      alt: 'Gear Up 2026 certificate from Universitas Negeri Surabaya: Harapan 2, National Business Plan Competition, awarded to Ghaniyul Amri Caulava.',
    },
  },
  {
    id: 'ibp',
    scope: 'International',
    kind: 'Business plan',
    rank: 'Finalist',
    title: 'International Business Plan Competition',
    description:
      'Finalist in the International Business Plan Competition (IBP) 2025 at the Faculty of Engineering, Universitas Brawijaya, with Rentani. Rentani is an Android marketplace where rice farmers in Sukoharjo rent nearby farm machinery and book an operator in the same order.',
    meta: [
      { label: 'Organizer', value: 'Faculty of Engineering, Universitas Brawijaya' },
      { label: 'Date', value: 'Oct 2025' },
      { label: 'Project', value: 'Rentani' },
    ],
    tags: ['AgriTech', 'Marketplace', 'Business plan'],
    team: null,
    certificate: null,
  },
  {
    id: 'upstract',
    scope: 'National',
    kind: 'Case study',
    rank: '2nd Place',
    title: 'UPSTRACT 7.0 Green Tactics',
    description:
      'Won 2nd place in the Green Tactics Case Study at UPSTRACT 7.0 2025, a renewable energy case competition held by the Environmental Engineering program of Universitas Pertamina. Our team proposed GROSCAR, a system that reuses leftover steam from the Lahendong geothermal power plant to dry farmers’ crops in 4 to 6 hours instead of 2 to 3 days of sun drying, with IoT sensors that let farmers monitor drying in real time from a mobile app.',
    meta: [
      { label: 'Organizer', value: 'Environmental Engineering, Universitas Pertamina' },
      { label: 'Date', value: 'Jun 2025' },
      { label: 'Role', value: 'Team lead' },
    ],
    tags: ['Renewable energy', 'IoT', 'Case study'],
    team: 'With Callista Aditia',
    certificate: {
      src: '/img/certs/upstract.webp',
      width: 1600,
      height: 1131,
      alt: 'UPSTRACT 7.0 certificate of appreciation from Universitas Pertamina: 2nd Place Winner of the Green Tactics Case Study, awarded to Ghaniyul Amri Caulava.',
    },
  },
  {
    id: 'wyiia',
    scope: 'International',
    kind: 'Invention award',
    rank: 'Gold Medal',
    title: 'World Youth Invention and Innovation Award',
    description:
      'Gold medal at the World Youth Invention and Innovation Award (WYIIA), organised by the Indonesian Young Scientist Association.',
    meta: [
      { label: 'Organizer', value: 'Indonesian Young Scientist Association' },
      { label: 'Date', value: 'Oct 2024' },
    ],
    tags: ['Invention'],
    team: null,
    certificate: null,
  },
]

export const skills = [
  {
    id: 'build',
    label: 'Build',
    title: 'Frameworks & Libraries',
    text: 'What the web projects run on, from the screen people tap to the test suite behind it.',
    items: [
      ['React', 'siReact'],
      ['Next.js', 'siNextdotjs'],
      ['Node.js', 'siNodedotjs'],
      ['Express', 'siExpress'],
      ['Tailwind CSS', 'siTailwindcss'],
      ['Jest', 'siJest'],
      ['Zustand', null],
      ['Zod', 'siZod'],
      ['GSAP', 'siGsap'],
      ['Lenis', null],
      ['Pandas', 'siPandas'],
      ['NumPy', 'siNumpy'],
    ],
  },
  {
    id: 'code',
    label: 'Code',
    title: 'Languages',
    text: 'C and x86 Assembly for the operating system, TypeScript and SQL for the web apps.',
    items: [
      ['C', 'siC'],
      ['x86 Assembly', null],
      ['JavaScript', 'siJavascript'],
      ['TypeScript', 'siTypescript'],
      ['Python', 'siPython'],
      ['SQL', null],
      ['HTML', 'siHtml5'],
      ['CSS', 'siCss'],
    ],
  },
  {
    id: 'data',
    label: 'Data',
    title: 'Databases & Cloud',
    text: 'Where the data lives, who is allowed to touch it, and where the apps are deployed.',
    items: [
      ['PostgreSQL', 'siPostgresql'],
      ['Supabase', 'siSupabase'],
      ['Firebase', 'siFirebase'],
      ['Vercel', 'siVercel'],
      ['GitHub Pages', 'siGithubpages'],
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    title: 'Developer Tools',
    text: 'Version control, CI that deploys on every push, an emulator for the OS, design files, and the build tool behind this site.',
    items: [
      ['Git', 'siGit'],
      ['GitHub Actions', 'siGithubactions'],
      ['QEMU', 'siQemu'],
      ['Figma', 'siFigma'],
      ['Vite', 'siVite'],
      ['VS Code', null],
    ],
  },
]

export const services = [
  {
    title: 'Full-stack web apps',
    text: 'From requirements to deployment: SRS, MVC design, REST endpoints with input validation, tests with Jest and a Vercel deploy.',
    proof: ['ITBELI', 'PanenPasti', 'Rentani'],
  },
  {
    title: 'Secure database design',
    text: 'PostgreSQL schemas with Row Level Security on every table, role-based access, and stock reserved inside a single transaction.',
    proof: ['PanenPasti', 'Rentani', 'ITBELI'],
  },
  {
    title: 'Offline-first PWAs',
    text: 'Installable web apps that keep working without internet, sync through Firebase, and ship through GitHub Actions.',
    proof: ['OverloadIQ'],
  },
  {
    title: 'Low-level systems',
    text: 'Paging, an EXT2 file system, a round-robin scheduler and process system calls, written in C and x86 Assembly.',
    proof: ['mbOSok'],
  },
  {
    title: 'Interface and visual design',
    text: 'App prototypes in Figma and visual assets for HMIF social media, events and internal communication.',
    proof: ['Rentani prototype', 'HMIF ITB'],
  },
  {
    title: 'Teaching and mentoring',
    text: 'Olympiad study materials, tryout analysis and coaching, in person and online, for junior and senior high school students.',
    proof: ['Pakar Belia', 'Hyundai Jump School'],
  },
]

export const projectFilters = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web' },
  { id: 'uiux', label: 'UI/UX Design' },
  { id: 'pwa', label: 'PWA' },
  { id: 'systems', label: 'Systems' },
]

export const projects = [
  {
    id: 'itbeli',
    name: 'ITBELI',
    tagline: 'Second-hand marketplace for ITB students',
    categories: ['web'],
    date: 'Dec 2026',
    year: '2026',
    summary:
      'A second-hand marketplace only for ITB students, built for the IF2150 Software Engineering course. Sign-up is limited to ITB emails and verified with a code.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Jest', 'Vercel'],
    team: 'Team of 5',
    links: [{ kind: 'code', label: 'Repository', href: 'https://github.com/ghaniyul/IF2150-RPL-K01-G02' }],
    media: {
      type: 'browser',
      url: 'itbeli · /listing-saya',
      shots: [{ src: '/img/projects/itbeli.webp', width: 1440, height: 700, alt: 'ITBELI My Listings page showing four items for sale with edit, sold and delete buttons.' }],
    },
    overview:
      'A second-hand marketplace only for ITB students, built for the IF2150 Software Engineering course. Registration is open only to ITB institutional emails and verified with a code sent by email. Users list items with photos and a cash-on-delivery location, search the catalogue with category and price filters, chat with sellers and receive notifications. To keep trust, users can report scams with evidence, and admins can remove listings or block accounts, with every action written to an audit log.',
    contributions: [
      'Followed the full software engineering cycle in a team of 5, from requirements (SRS) and MVC architecture design to implementation and testing.',
      'Built the reporting and moderation module (6 use cases): violation reports with screenshot evidence, an admin dashboard, listing removal, and account blocking secured by role-based authorization and database transactions.',
    ],
  },
  {
    id: 'panenpasti',
    name: 'PanenPasti',
    tagline: 'Harvest pre-orders from farmers to culinary MSMEs',
    categories: ['web'],
    date: 'Nov 2026',
    year: '2026',
    summary:
      'Connects farmers in Garut directly with culinary MSMEs in Bandung. Buyers order before harvest, and stock is locked in one database transaction.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Zod', 'Vercel'],
    team: 'Team Cumlaude, Logicodix 2026 finalist',
    links: [{ kind: 'code', label: 'Repository', href: 'https://github.com/dhanesmd3/PanenPasti' }],
    media: {
      type: 'browser-phone',
      url: 'panenpasti · beranda penjual',
      shots: [
        { src: '/img/projects/panenpasti-desktop.webp', width: 1080, height: 675, alt: 'PanenPasti seller home page with a harvest illustration and incoming orders.' },
        { src: '/img/projects/panenpasti-mobile.webp', width: 585, height: 1266, alt: 'PanenPasti mobile home page showing market reference prices for red chili.' },
      ],
    },
    overview:
      'A harvest pre-order platform that connects farmers in Garut directly with culinary MSMEs in Bandung, without middlemen. Farmers set the price and harvest date, buyers order before the harvest, and stock is locked in a single database transaction so two buyers can never order the same stock. An AI assistant helps write needs and listings, automatic matching suggests suitable suppliers, and price predictions are calculated from Bank Indonesia data.',
    contributions: [
      'Built the backend of the harvest pre-order web app.',
      'Designed the PostgreSQL database with Row Level Security on every table, so each user can only see and change their own data.',
      'Wrote database functions that reserve stock in a single transaction, so stock is never oversold when several buyers order at the same time.',
      'Implemented login with seller and buyer roles and REST API endpoints with input validation, deployed on Vercel.',
    ],
  },
  {
    id: 'rentani',
    name: 'Rentani',
    tagline: 'Farm equipment rental for villages',
    categories: ['uiux', 'web'],
    date: 'Nov 2026',
    year: '2026',
    summary:
      'Farmers rent tractors, pumps and planters from owners nearby. Every handover is photographed in the app, so damage disputes are settled on evidence.',
    stack: ['React', 'Express', 'PostgreSQL 16', 'Node.js', 'Figma'],
    team: 'Gear Up 5th place, IBP 2025 finalist',
    links: [{ kind: 'design', label: 'Figma prototype', href: 'https://www.figma.com/design/zaI1oLWNnMw0PMIyuXrtQl/' }],
    media: {
      type: 'phones',
      shots: [
        { src: '/img/projects/rentani-1.webp', width: 360, height: 800, alt: 'Rentani home screen with balance, quick actions and rental schedule.', caption: 'Home' },
        { src: '/img/projects/rentani-2.webp', width: 360, height: 800, alt: 'Rentani equipment rental screen with category filters and nearby tools.', caption: 'Rent tools' },
        { src: '/img/projects/rentani-3.webp', width: 360, height: 800, alt: 'Rentani farmers forum screen with discussion topics.', caption: 'Farmers forum' },
      ],
    },
    overview:
      'An app for renting farm equipment between villagers: farmers rent tractors, pumps or planters from equipment owners nearby. Because this kind of rental easily ends in damage disputes, the app is built on evidence: the condition of the tool is photographed with the in-app camera at handover and return, the deposit is held by a neutral party, damage claims need evidence and can be disputed by the renter, and admins decide based on the photos. The app serves four roles: renter, equipment owner, operator and admin.',
    contributions: [
      'Built a farm equipment rental web app for villages, with a protection system based on photo evidence and a neutral deposit.',
      'Implemented login with verification codes sent by email and WhatsApp, and secured data with PostgreSQL Row Level Security.',
    ],
  },
  {
    id: 'mbosok',
    name: 'mbOSok',
    tagline: '32-bit x86 operating system',
    categories: ['systems'],
    date: 'Nov 2026',
    year: '2026',
    summary:
      'A 32-bit x86 OS written from scratch, with paging, an EXT2 file system, a user-mode shell and a round-robin scheduler.',
    stack: ['C', 'x86 Assembly', 'QEMU', 'GRUB'],
    team: 'Team of 4',
    links: [],
    media: { type: 'cover', lines: ['C', 'x86 ASM', 'QEMU'] },
    overview:
      'A 32-bit x86 operating system built from scratch in a team of four. It boots through GRUB in QEMU and has paging, an EXT2 file system and a user-mode shell.',
    contributions: [
      'Built a 32-bit x86 OS from scratch in a team of 4, with paging, an EXT2 file system and a user-mode shell.',
      'Implemented a round-robin scheduler with context switching, so several programs run at once with their memory kept separate.',
      'Added process system calls (exec, kill, ps) and a real-time clock app that runs in the background.',
    ],
  },
  {
    id: 'overloadiq',
    name: 'OverloadIQ',
    tagline: 'Gym training tracker PWA',
    categories: ['pwa'],
    date: 'Oct 2026',
    year: '2026',
    summary:
      'An installable gym tracker that works offline. It builds a training program, then adjusts the load of the next set from what you log.',
    stack: ['React', 'TypeScript', 'Zustand', 'Firebase', 'Tailwind CSS', 'GitHub Actions'],
    team: 'Solo project',
    links: [{ kind: 'code', label: 'Repository', href: 'https://github.com/ghaniyul/overloadiq' }],
    media: {
      type: 'phones',
      shots: [
        { src: '/img/projects/overloadiq-1.webp', width: 470, height: 1017, alt: 'OverloadIQ today screen with the Full Body A workout list.', caption: 'Today' },
        { src: '/img/projects/overloadiq-2.webp', width: 470, height: 1017, alt: 'OverloadIQ program screen with the A-B-A split rotation.', caption: 'Program' },
        { src: '/img/projects/overloadiq-3.webp', width: 470, height: 1017, alt: 'OverloadIQ set logging screen with weight and reps controls.', caption: 'Log a set' },
      ],
    },
    overview:
      'A gym training tracker web app that can be installed on a phone and keeps running without internet. After the user fills in their details and the equipment they have, the app builds a training program automatically, then adjusts the load of the next set from the logged results.',
    contributions: [
      'Built an offline-first gym tracker PWA whose progression engine adjusts the training load after every logged set.',
      'Added Google login with Firebase cloud sync, plus automatic testing and deployment to GitHub Pages through GitHub Actions.',
    ],
  },
  {
    id: 'osn',
    name: 'OSN Tutor Site',
    tagline: 'Teaching profile and olympiad question archive',
    categories: ['web'],
    date: 'Jun 2026',
    year: '2026',
    summary:
      'A teaching profile and an archive of Physics and Biology olympiad questions, grouped by field and labelled EASY, MED or HARD.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Firebase Auth', 'Firestore', 'GitHub Pages'],
    team: 'Solo project',
    links: [{ kind: 'live', label: 'Live site', href: 'https://ghaniyul.github.io/portofolio-osn/' }],
    media: {
      type: 'browser',
      url: 'ghaniyul.github.io/portofolio-osn/#osn-archive',
      shots: [{ src: '/img/projects/osn.webp', width: 1400, height: 840, alt: 'OSN tutor site archive page listing olympiad question sets with download buttons.' }],
    },
    overview:
      'A teaching profile and an archive of Physics and Biology olympiad questions for students preparing for OSN. Questions are grouped by field, labelled EASY, MED or HARD, and open directly as PDFs.',
    contributions: [
      'Built a website with a short teaching portfolio and links to study materials and practice questions.',
      'Used Firebase on Google Cloud for login, so only the owner can upload questions and materials.',
    ],
  },
]

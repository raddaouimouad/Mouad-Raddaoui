export const PROFILE = {
  name: 'Mouad Raddaoui',
  title: { en: 'Full-Stack Developer', fr: 'Développeur Full-Stack' },
  email: 'raddaouimouad@gmail.com',
  location: 'Morocco',
  github: 'https://github.com/raddaouimouad',
  linkedin: 'https://www.linkedin.com/in/mouad-raddaoui-bb4742339/',
  cv: '/cv_mr.pdf',
}

export const PROJECTS = [
  {
    slug: 'reporting-project', num: '01', title: 'Reporting Project', year: '2025', link: 'https://repotingproject-5u23pn82g-none-2ee9.vercel.app/login', github: 'https://github.com/raddaouimouad/repoting_project',
    image: '/projects/reporting_project.png',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Recharts', 'Vercel'],
    desc: { en: 'Full-stack reporting dashboard with session-based authentication, KPI charts, and export capabilities.', fr: 'Tableau de bord de reporting full-stack avec authentification basée sur des sessions, graphiques KPI et capacités d\'export.' },
    longDesc: { en: 'A complete reporting dashboard built with React + Vite frontend and Node.js + Express + MongoDB backend. Features session-based login, protected routes, KPI visualizations with Recharts, and data export.', fr: 'Un tableau de bord de reporting complet créé avec le frontend React + Vite et le backend Node.js + Express + MongoDB. Comprend une authentification basée sur des sessions, des routes protégées, des visualisations KPI avec Recharts et des export de données.' },
    highlights: { en: ['Session-based login', 'Protected routes', 'KPI charts with Recharts', 'Data export'], fr: ['Authentification basée sur des sessions', 'Routes protégées', 'Graphiques KPI avec Recharts', 'Export de données'] },
  },
  {
    slug: 'govcode', num: '02', title: 'GovCode', year: '2026', link: 'https://gov-code-79075921.base44.app', github: 'https://github.com/raddaouimouad/GovCode',
    image: '/projects/govcode.png',
    tags: ['React.js', 'Vite', 'Tailwind CSS', 'Laravel', 'PHP', 'REST API', 'Laravel Sanctum', 'MySQL'],
    desc: { en: 'Government code & public services platform — searchable legislation, structured documents, and a clean reading experience for citizens and staff.', fr: 'Plateforme de codes et services publics — législation consultable, documents structurés et lecture claire pour citoyens et personnel.' },
    longDesc: { en: 'Government codes & public services platform: full-text search across legislation, documents structured by category, and a clean reading experience for citizens and staff.', fr: 'Plateforme de codes et services publics : recherche plein texte dans la législation, documents structurés par catégorie, et expérience de lecture claire pour les citoyens et le personnel.' },
    highlights: { en: ['Full-text search', 'Categorised documents', 'Responsive reader UI'], fr: ['Recherche plein texte', 'Documents par catégorie', 'Interface lecteur responsive'] },
  },
  {
    slug: 'fini',
    num: '03',
    title: 'FINI — Save. Play. Shop.',
    year: '2026',
    link: 'https://fini-smart-save-iwvt.vercel.app',
    github: 'https://github.com/raddaouimouad/Fini-smart-save',
    image: '/projects/fini-smart.png',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Recharts', 'JWT', 'Vercel'],
    desc: {
      en: 'Full-stack fintech & loyalty platform combining smart savings goals, inter-merchant FINI Coins rewards, partner coupons, and a gaming top-up marketplace.',
      fr: 'Plateforme fintech et fidélité full-stack combinant objectifs d’épargne, récompenses inter-marchands FINI Coins, coupons partenaires et boutique gaming.'
    },
    longDesc: {
      en: 'FINI (Save. Play. Shop. Get rewarded.) is a MERN stack platform built with React, Vite, Tailwind CSS, Node.js, Express, and MongoDB. It features Quick Save micro-savings goals and automated plans, a unified FINI Coins loyalty wallet, partner coupon redemptions, a gaming top-up store, Recharts analytics dashboards, and JWT-secured user & admin portals.',
      fr: 'FINI (Save. Play. Shop. Get rewarded.) est une plateforme MERN conçue avec React, Vite, Tailwind CSS, Node.js, Express et MongoDB. Elle propose des objectifs d’épargne Quick Save et plans automatisés, un portefeuille de fidélité FINI Coins, des coupons partenaires, une boutique gaming, des tableaux de bord Recharts et des portails utilisateur et admin sécurisés par JWT.'
    },
    highlights: {
      en: ['Savings goals & Quick Save plans', 'FINI Coins & partner coupons', 'Gaming top-up marketplace', 'JWT auth & Admin dashboard'],
      fr: ['Objectifs d’épargne & Quick Save', 'FINI Coins & coupons partenaires', 'Boutique & recharges gaming', 'Auth JWT & Dashboard admin']
    }
  },
  {
    slug: 'echoguide',
    num: '04',
    title: 'EchoGuide',
    year: '2026',
    link: 'https://echo-morocco-guide.base44.app',
    github: null,
    image: '/projects/echo-guide.png',
    tags: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose'],
    desc: {
      en: 'Smart tourism platform for Morocco — multilingual audio guides, AI trip planning, QR-based POI discovery, Darija assistant, and budget management in one app.',
      fr: 'Plateforme touristique intelligente dédiée au Maroc — guides audio multilingues, planification IA, découverte par QR Code, assistant Darija et gestion de budget en une seule app.'
    },
    longDesc: {
      en: "EchoGuide is a smart tourism platform built for Morocco, designed to give travelers a richer, more interactive experience. It combines audio guides in multiple languages triggered via QR Code, an AI-powered trip planner, interactive navigation, a local price guide, a Darija language assistant, travel and budget management, and a tourism support service — all within a single MERN stack application.",
      fr: "EchoGuide est une plateforme touristique intelligente dédiée au Maroc, conçue pour offrir aux voyageurs une expérience plus riche et interactive. Elle réunit des guides audio multilingues accessibles par QR Code, un planificateur de voyage alimenté par l'IA, une navigation interactive, un guide des prix locaux, un assistant linguistique Darija, la gestion des voyages et du budget, ainsi qu'un service d'assistance touristique — le tout dans une seule application MERN."
    },
    highlights: {
      en: [
        'QR Code multilingual audio guides',
        'AI-powered trip planning',
        'Darija language assistant',
        'Travel & budget management'
      ],
      fr: [
        'Guides audio multilingues par QR Code',
        'Planification de voyage par IA',
        'Assistant linguistique Darija',
        'Gestion voyage & budget'
      ]
    }
  },
  
  {
    slug: 'smart-agri',
    num: '05',
    title: 'SmartAgri',
    year: '2026',
    link: 'https://smart-agri-ai.base44.app',
    github: null,
    image: '/projects/smart-agri.png',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Recharts', 'Node.js', 'REST API'],
    desc: {
      en: 'AI-powered smart farming platform for managing farms, drone missions, crop health analytics, and field monitoring.',
      fr: 'Plateforme d’agriculture intelligente propulsée par l’IA pour gérer fermes, missions drone, santé des cultures et suivi des parcelles.'
    },
    longDesc: {
      en: 'SmartAgri AI is a smart farming operations platform for managing farms and fields, scheduling drone missions, tracking crop health trends with interactive analytics, reviewing AI-detected issues, and generating agricultural reports from a unified dashboard.',
      fr: 'SmartAgri AI est une plateforme de gestion agricole intelligente permettant de gérer fermes et parcelles, planifier des missions drone, suivre l’évolution de la santé des cultures avec des graphiques interactifs, analyser les détections IA et générer des rapports.'
    },
    highlights: {
      en: [
        'Farms, fields & interactive field map',
        'Drone missions & AI issue detections',
        'Crop health analytics & trend charts',
        'Reports, notifications & monitoring'
      ],
      fr: [
        'Gestion des fermes, parcelles & carte',
        'Missions drone & détections IA',
        'Analytics & tendances de santé des cultures',
        'Rapports, notifications & suivi en continu'
      ]
    }
  },
]

export const SKILLS = [
  'React.js', 'JavaScript', 'HTML', 'CSS', 'Bootstrap', 'Vite', 'Recharts',
  'Node.js', 'Express.js', 'REST API', 'PHP', 'Laravel', 'Python',
  'MongoDB', 'MySQL',
  'Git', 'Linux'
]

export const STACK = [
  {
    title: { en: "Frontend", fr: "Frontend" },
    desc: {
      en: "Interactive interfaces, responsive layouts, modern design and charting tools.",
      fr: "Interfaces interactives, design responsive, ergonomie moderne et visualisations."
    },
    tags: ["React.js", "JavaScript", "HTML", "CSS", "Bootstrap", "Vite", "Recharts"]
  },
  {
    title: { en: "Backend", fr: "Backend" },
    desc: {
      en: "RESTful APIs, server-side development, business logic and system integration.",
      fr: "APIs RESTful, développement backend, logique métier et intégration système."
    },
    tags: ["Node.js", "Express.js", "REST API", "PHP", "Laravel", "Python"]
  },
  {
    title: { en: "Databases", fr: "Bases de données" },
    desc: {
      en: "Relational and NoSQL data modeling, storage and performance optimization.",
      fr: "Modélisation, stockage et optimisation de bases de données relationnelles et NoSQL."
    },
    tags: ["MongoDB", "MySQL"]
  },
  {
    title: { en: "Tools & System", fr: "Outils & Système" },
    desc: {
      en: "Version control, Linux terminal environments and development workflows.",
      fr: "Contrôle de version, environnements Linux, terminal et flux de travail."
    },
    tags: ["Git", "Linux"]
  }
]

export const EDUCATION = [
  {
    period: '2024 — 2026',
    degree: {
      en: 'Specialized Technician in Full-Stack Web Development',
      fr: 'Technicien Spécialisé en Développement Digital (Full-Stack)',
    },
    school: 'OFPPT — ISTA',
    location: { en: 'Morocco', fr: 'Maroc' },
    desc: {
      en: 'Focused on modern web architecture, React, Node.js, Laravel, relational & NoSQL databases, and agile project delivery.',
      fr: 'Spécialisation en architecture web moderne, React, Node.js, Laravel, bases de données relationnelles & NoSQL et méthodologies agiles.',
    },
  },
  {
    period: '2024',
    degree: {
      en: 'Baccalaureate in Physical Sciences',
      fr: 'Baccalauréat Sciences Physiques',
    },
    school: { en: 'High School', fr: 'Lycée' },
    location: { en: 'Morocco', fr: 'Maroc' },
    desc: {
      en: 'Scientific track with strong foundations in mathematics, physics, and analytical problem solving.',
      fr: 'Parcours scientifique avec de solides bases en mathématiques, physique et résolution analytique de problèmes.',
    },
  },
]

export const CERTIFICATES = [
  {
    title: {
      en: 'Cybersecurity: Securing Systems, Networks & Infrastructure',
      fr: 'Cybersécurité : Sécurisation des Systèmes, Réseaux et Infrastructures',
    },
    issuer: 'OFPPT',
    year: '2026',
    url: '',
  },
  {
    title: {
      en: 'Python Essentials',
      fr: 'Python Essentials',
    },
    issuer: 'Cisco',
    year: '2025',
    url: '',
  },
  {
    title: {
      en: '1 MILLION PROMPTERS',
      fr: '1 MILLION PROMPTERS',
    },
    issuer: 'Dubai Future Foundation',
    year: '2026',
    url: '',
  },
]
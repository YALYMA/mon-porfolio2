export const site = {
  name: "Mamadou Yaly",
  role: "Développeur Web Full Stack",
  status: "Disponible pour un poste",
  tagline:
    "Je développe des applications web modernes, performantes et sécurisées avec Next.js, React et PostgreSQL.",
  location: "Dakar, Sénégal",
  email: "contact@mamadouyaly.dev", // TODO: remplacer par l'email réel
  phone: "+221 756425496", // TODO: remplacer par le numéro réel
  github: "https://github.com/YALYMA",
  linkedin: "https://linkedin.com/in/mamadou-yaly", // TODO placeholder
  portfolioUrl: "https://mamadouyaly.vercel.app",
  cvUrl: "/cv-mamadou-yaly.pdf",
  university: "Université Numérique Cheikh Hamidou Kane (UN-CHK)",
  avatar: "/images/avatar-placeholder.svg", // TODO — Étape 3 : remplacer par une vraie photo
};

export const stats = [
  { value: 4, suffix: "+", label: "Projets réalisés" },
  { value: 0, suffix: "", label: "Master Ingénierie Logicielle", isText: true, textValue: "Master" },
  { value: 10, suffix: "+", label: "Technologies maîtrisées" },
  { value: 100, suffix: "%", label: "Responsive" },
];

export const about = {
  paragraphs: [
    "Étudiant en Master Ingénierie Logicielle à l'Université Numérique Cheikh Hamidou Kane, je conçois des applications web de bout en bout : de l'architecture back-end à l'expérience utilisateur front-end.",
    "Ma pratique s'est construite sur des projets réels — plateformes marchandes, outils de gestion, applications collaboratives — où j'ai dû résoudre des problèmes concrets de performance, de sécurité et d'expérience utilisateur, pas seulement suivre un cours.",
    "Je recherche aujourd'hui un poste où je peux mettre cette autonomie technique au service d'une mission concrète : la maintenance et l'évolution des outils numériques d'une institution comme l'UN-CHK m'intéressent particulièrement, car j'y retrouve mon terrain de jeu naturel — le web, la donnée, et l'utilisateur final.",
  ],
  qualities: [
    "Autonomie technique",
    "Rigueur et qualité du code",
    "Curiosité et veille technologique",
    "Communication claire",
  ],
};

export const skills = {
  frontend: [
    { name: "HTML5", level: 95 },
    { name: "CSS3", level: 90 },
    { name: "JavaScript", level: 92 },
    { name: "TypeScript", level: 85 },
    { name: "React", level: 88 },
    { name: "Next.js", level: 90 },
    { name: "Tailwind CSS", level: 92 },
  ],
  backend: [
    { name: "Node.js", level: 85 },
    { name: "PHP", level: 70 },
    { name: "API REST", level: 88 },
    { name: "PostgreSQL", level: 82 },
    { name: "MySQL", level: 78 },
    { name: "SQL", level: 80 },
  ],
  tools: [
    { name: "Git", level: 90 },
    { name: "GitHub", level: 90 },
    { name: "VS Code", level: 95 },
    { name: "Vercel", level: 85 },
    { name: "Cloudinary", level: 75 },
    { name: "Auth.js", level: 78 },
  ],
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  features: string[];
  stack: string[];
  architecture: string;
  challenges: string;
  solutions: string;
  skillsGained: string[];
  image: string;
  demoUrl?: string;
  githubUrl?: string;
  featured?: boolean;
};

// TODO — Étape 3 : remplacer par le contenu réel de chaque projet (captures d'écran, liens, détails vérifiés)
export const projects: Project[] = [
  {
    slug: "etudmarket",
    title: "EtudMarket",
    subtitle: "Plateforme marchande dédiée aux étudiants",
    description:
      "Marketplace permettant aux étudiants d'acheter et de vendre entre eux (matériel, services, cours) au sein de leur campus.",
    problem:
      "Les étudiants manquaient d'un espace centralisé, fiable et sécurisé pour échanger biens et services au sein de leur communauté universitaire.",
    features: [
      "Authentification sécurisée des utilisateurs",
      "Publication et gestion d'annonces",
      "Recherche et filtrage des produits",
      "Messagerie entre acheteurs et vendeurs",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    architecture:
      "Application full-stack avec rendu serveur, base de données relationnelle et API REST pour la gestion des annonces et utilisateurs.",
    challenges:
      "Garantir la sécurité des échanges et la fiabilité des données en environnement multi-utilisateurs.",
    solutions:
      "Mise en place d'une authentification robuste et de règles de validation strictes côté serveur.",
    skillsGained: ["Architecture full-stack", "Sécurité applicative", "Gestion de base de données"],
    image: "/images/projects/etudmarket.svg",
    demoUrl: "https://etudmarketf.vercel.app/",
    featured: true,
  },
  {
    slug: "techno-web-app",
    title: "Projet Technologie d'Application Web",
    subtitle: "Application web pédagogique",
    description:
      "Application développée dans le cadre du module Technologies d'Application Web, mettant en pratique les fondamentaux du développement web moderne.",
    problem: "Mettre en application les concepts théoriques du cours sur un cas concret.",
    features: ["Interface responsive", "Gestion d'état côté client", "Consommation d'API"],
    stack: ["React", "JavaScript", "CSS3"],
    architecture: "Application front-end structurée en composants réutilisables.",
    challenges: "Structurer un code maintenable dans un temps de développement limité.",
    solutions: "Découpage en composants et respect des bonnes pratiques React.",
    skillsGained: ["Architecture front-end", "Gestion d'état", "Consommation d'API REST"],
    image: "/images/projects/techno-web.svg",
  },
  {
    slug: "todo-list",
    title: "Mini Projet To-Do List",
    subtitle: "Gestionnaire de tâches",
    description:
      "Application de gestion de tâches avec création, édition, suppression et persistance des données.",
    problem: "Comprendre et implémenter un cycle CRUD complet.",
    features: ["Ajout / édition / suppression de tâches", "Persistance des données", "Interface intuitive"],
    stack: ["JavaScript", "HTML5", "CSS3"],
    architecture: "Application front-end avec stockage local des données.",
    challenges: "Gérer la persistance des données sans back-end.",
    solutions: "Utilisation du stockage local du navigateur avec synchronisation de l'état.",
    skillsGained: ["Logique CRUD", "Manipulation du DOM", "Gestion d'état local"],
    image: "/images/projects/todo-list.svg",
  },
  {
    slug: "bases-donnees-distribuees",
    title: "Projet Base de Données Distribuées",
    subtitle: "Étude et implémentation de systèmes distribués",
    description:
      "Projet académique portant sur la conception et la mise en œuvre de bases de données distribuées.",
    problem:
      "Comprendre les enjeux de cohérence, de disponibilité et de partitionnement dans les systèmes distribués.",
    features: ["Répartition des données", "Gestion de la cohérence", "Requêtes distribuées"],
    stack: ["SQL", "PostgreSQL"],
    architecture: "Architecture répartie sur plusieurs nœuds de bases de données.",
    challenges: "Assurer la cohérence des données entre les différents nœuds.",
    solutions: "Application des principes du théorème CAP et des stratégies de réplication adaptées.",
    skillsGained: ["Systèmes distribués", "Modélisation de données", "SQL avancé"],
    image: "/images/projects/bdd-distribuees.svg",
  },
];

export const timeline = [
  { title: "Master Ingénierie Logicielle", period: "UN-CHK ", description: " ingénieurie logiciel ." },
  { title: " Licence Informatique", period: "UN-CHK", description: " Spécialisation en conception dévéloppement xeb." },
  { title: "Certification en IA", period: " Forcen", description: "IA Général " },
  
  ];


export const services = [
  { title: "Développement Web", description: "Sites et applications sur mesure, du prototype à la mise en production." },
  { title: "Création d'API", description: "APIs REST robustes et documentées pour connecter vos services." },
  { title: "Maintenance", description: "Suivi, correctifs et évolutions d'applications existantes." },
  { title: "Responsive Design", description: "Interfaces parfaitement adaptées à tous les écrans." },
  { title: "Optimisation", description: "Amélioration des performances et de l'expérience utilisateur." },
  { title: "SEO", description: "Référencement technique pour une meilleure visibilité." },
  { title: "Déploiement", description: "Mise en production sur Vercel et environnements cloud." },
  { title: "Base de données", description: "Conception et gestion de bases de données relationnelles." },
];

export const whyMe = [
  "Autonomie",
  "Organisation",
  "Esprit d'équipe",
  "Curiosité",
  "Veille technologique",
  "Respect des délais",
  "Qualité du code",
  "Résolution de problèmes",
];

export const education = [
  { degree: "Licence Informatique", institution: "", period: "Université Numérique Cheikh Hamidou Kane" },
  { degree: "Master Ingénierie Logicielle", institution: "Université Numérique Cheikh Hamidou Kane",  },
];

export const languages = [
  { name: "Français", level: 100 },
  { name: "Anglais", level: 70 },
];

export const certifications: { title: string; issuer: string; date: string; url?: string }[] = [
  // TODO — Étape 3 : ajouter les certifications réelles si disponibles
];

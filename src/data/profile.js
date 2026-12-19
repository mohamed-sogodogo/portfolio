// ─────────────────────────────────────────────────────────────
//  TON CONTENU : c'est le seul fichier à modifier pour personnaliser le site.
//  Tout ce qui est entre [crochets] est encore à compléter.
// ─────────────────────────────────────────────────────────────

export const profile = {
  firstName: 'Mohamed',
  fullName: 'Mohamed Sogodogo',
  role: 'Développeur Java Full Stack',
  tagline:
    '5 ans d’expérience sur des applications critiques dans l’assurance et la logistique. ' +
    'Java 21 et Spring Boot 3 côté back, Angular et React en TypeScript côté front.',
  quote: 'Un bon code, c’est celui que le prochain développeur comprend du premier coup.',
  location: 'Île-de-France',
  availability: 'Disponible immédiatement · CDI',
  email: 'msogodogo@outlook.fr',
  // Dépose ton CV dans le dossier public/ sous le nom cv.pdf
  cvUrl: '/cv.pdf',
  // Dépose ta photo dans public/ sous le nom avatar.webp (sinon tes initiales s'affichent)
  avatarUrl: '/avatar.webp',
  socials: {
    github: 'https://github.com/mohamed-sogodogo',
    linkedin: 'https://www.linkedin.com/in/mohamed-sd',
  },
}

export const about = {
  text:
    'Développeur Java Full Stack, je travaille depuis 5 ans sur des applications métier exigeantes : ' +
    'gestion d’assurance santé chez AXA, pilotage temps réel de robots d’entrepôt chez SAVOYE, gestion de fret chez GEODIS. ' +
    'J’ai migré une application de Java 13 à 21 en production, sécurisé des API avec Spring Security, OAuth2 et Keycloak, ' +
    'et je développe au quotidien avec l’aide de l’IA (Claude Code, GitHub Copilot).',
  highlights: [
    { title: 'Back-end', text: 'Java 8 à 25, Spring Boot 2 à 4, Spring Security, JPA / Hibernate, API REST, GraphQL, Kafka' },
    { title: 'Front-end', text: 'React 17 à 19, Angular 8 à 19, TypeScript, TanStack, Tailwind CSS, Material UI' },
    {
      title: 'Formation',
      text: 'Master Monnaie, Banque, Finance (Université de Rouen, 2020) · Licence Sciences Informatiques (2016)',
    },
  ],
  tools: [
    'Java 21 / 25',
    'Spring Boot 3 / 4',
    'Spring Security',
    'Keycloak',
    'React',
    'Angular',
    'TypeScript',
    'Kafka',
    'PostgreSQL',
    'MongoDB',
    'SQL Server',
    'Redis',
    'Docker',
    'Jenkins',
    'Azure Pipelines',
    'JUnit / Mockito',
    'Git',
    'Claude Code',
  ],
}

export const experience = [
  {
    period: 'Février 2026 – aujourd’hui',
    title: 'Développeur Full Stack Java / React',
    company: 'Frequencies (mission bénévole)',
    points: [
      'Conçu et livré seul une application de reçus fiscaux Cerfa signés électroniquement : quelques secondes au lieu de 10 minutes à la main.',
      'API sécurisée avec Spring Security et OAuth2 (JWT), intégration de l’API Sirène pour identifier les entreprises donatrices.',
    ],
  },
  {
    period: 'Février 2024 – Octobre 2025',
    title: 'Développeur Full Stack Java / React',
    company: 'Client : SAVOYE',
    points: [
      'Évolutions d’une application temps réel de pilotage de robots d’entrepôt, pour 4 grands clients de la logistique.',
      'Migration de Java 13 à 21 et de Spring Boot 2.7 à 3.2 en production.',
    ],
  },
  {
    period: 'Décembre 2021 – Janvier 2024',
    title: 'Développeur Full Stack Java / Angular',
    company: 'Client : AXA',
    points: [
      'Évolutions d’une application de complémentaire santé utilisée par plus de 500 gestionnaires.',
      'Livraison d’un mode accessibilité pour les malvoyants (contraste élevé, lecteurs d’écran).',
    ],
  },
  {
    period: 'Août 2020 – Décembre 2021',
    title: 'Développeur Java J2EE / Angular',
    company: 'Client : GEODIS',
    points: [
      'Évolutions d’une application de gestion de fret : suivi des expéditions, planification des transports, stocks.',
      'Couche métier Java / J2EE et accès aux données avec Hibernate, interfaces Angular 8.',
    ],
  },
]

// Projets mis en avant.
// - confidential: 'client' ou 'association' → le badge « code confidentiel » s'affiche
//   et aucun lien vers le code n'est proposé.
// - Pour une image, dépose-la dans public/projects/ et mets son chemin dans "image".
export const projects = [
  {
    title: 'GED – Gestion de documents',
    category: 'Projet personnel · open source',
    summary:
      'Application full stack pour déposer, rechercher, consulter et envoyer des documents, avec tableau de bord. Démonstration complète en une commande : docker compose up.',
    role: 'Projet personnel, conçu et développé seul.',
    stack: ['Java 25', 'Spring Boot 4', 'Spring Security', 'JWT', 'Spring Data JPA', 'PostgreSQL', 'Flyway', 'Angular 19', 'Docker Compose', 'Testcontainers', 'GitHub Actions'],
    points: [
      'Connexion par JWT avec Spring Security Resource Server, droits de suppression réservés à l’auteur et aux administrateurs.',
      'Recherche insensible aux accents et aux majuscules, filtres, tri et pagination ; dépôt multiple avec aperçu.',
      'Erreurs au format ProblemDetail (RFC 9457) et cohérence garantie entre fichiers et base de données.',
      'Tests d’intégration sur un vrai PostgreSQL avec Testcontainers, intégration continue GitHub Actions.',
    ],
    image: '',
    repo: 'https://github.com/mohamed-sogodogo/ged-fullstack',
    demo: '',
  },
  {
    title: 'Reçus fiscaux Cerfa',
    category: 'Mission bénévole · Frequencies',
    confidential: 'association',
    summary:
      'Application de gestion comptable et des dons pour une association de mécénat, qui génère des reçus fiscaux Cerfa signés électroniquement.',
    role: 'Conçue et livrée seul, du back-end Spring Boot au front-end React.',
    stack: ['Java 21', 'Spring Boot 3.5', 'Spring Security', 'OAuth2', 'Firestore', 'PDFBox', 'React 19', 'TypeScript', 'TanStack', 'Zod', 'Azure Pipelines'],
    points: [
      'Reçus générés en quelques secondes au lieu de 10 minutes à la main.',
      'API sécurisée avec OAuth2 Resource Server (JWT).',
      'Intégration de l’API Sirène pour identifier les entreprises donatrices par SIRET.',
      'Front développé en mode agentique avec Claude Code, tests JUnit et Vitest, intégration continue Azure Pipelines.',
    ],
    image: '',
    repo: '',
    demo: '',
  },
  {
    title: 'Pilotage de robots d’entrepôt',
    category: 'Mission client · SAVOYE',
    confidential: 'client',
    summary: 'Application temps réel de pilotage d’équipements robotisés en entrepôt, utilisée par de grands acteurs de la logistique.',
    role: 'Développeur full stack dans l’équipe produit, avec des déplacements sur site chez les clients.',
    stack: ['Java 21', 'Spring Boot 3.2', 'Kafka', 'GraphQL', 'React', 'TypeScript', 'Keycloak', 'Redis', 'Neo4J', 'MongoDB', 'Docker'],
    points: [
      'Migration de Java 13 à 21 et de Spring Boot 2.7 à 3.2, en production.',
      'Nouvelles fonctionnalités React / TypeScript pour 4 grands clients.',
      'Sécurisation des accès avec Keycloak, diagnostic et correction d’anomalies en production.',
    ],
    image: '',
    repo: '',
    demo: '',
  },
  {
    title: 'Kata Tondeuse',
    category: 'Test technique · open source',
    summary:
      'Simulation du déplacement de tondeuses automatiques sur une pelouse, à partir d’un fichier d’instructions. Réalisé pour un test technique.',
    role: 'Réalisé seul, en TDD.',
    stack: ['Java', 'Maven', 'JUnit', 'ArchUnit', 'TDD', 'Clean Architecture', 'GitHub Actions'],
    points: [
      'Développé en TDD : chaque règle du kata est couverte par un test.',
      'Clean Architecture : domaine indépendant, ports et adaptateurs pour la lecture et l’affichage.',
      'Règle de dépendance vérifiée à chaque build par un test ArchUnit.',
      'Fichiers invalides refusés avec un message d’erreur clair.',
    ],
    image: '',
    repo: 'https://github.com/mohamed-sogodogo/kata-tondeuse',
    demo: '',
  },
  // Pour ajouter un projet : copie un bloc { ... } ci-dessus et modifie-le.
]

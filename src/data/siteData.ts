export const IMAGES = {
  heroSideLeft: '/images/radar-comparison.svg',
  heroMain: '/images/hero-main.jpg',
  heroSideRight: '/images/video-tagging.svg',
  storyLarge: '/images/scout-analysis.jpg',
  storySmall: '/images/team-network.svg',
  featureDiscovery: '/images/radar-comparison.svg',
  featureAnalytics: '/images/hero-main.jpg',
  featureReports: '/images/video-tagging.svg',
  featureNetwork: '/images/team-network.svg',
  demoFeature: '/images/scout-analysis.jpg',
  communitySecondary: '/images/radar-comparison.svg',
  testimonialAvatar: '/images/scout-analysis.jpg',
};

export interface EventItem {
  slug: string;
  category: string;
  date: string;
  fullDate: string;
  title: string;
  summary: string;
  price: string;
  location: string;
  image: string;
  sectionHeading: string;
  description: string;
  subHeading: string;
  details: string;
}

export const EVENTS: EventItem[] = [
  {
    slug: 'ai-scouting-webinar',
    category: 'Démo en direct',
    date: '14 octobre 2026',
    fullDate: 'Mercredi 14 octobre 2026',
    title: 'Présentation en direct de ProScout AI',
    summary: 'Une session interactive montrant comment les équipes automatisent la détection de talents et l’analyse vidéo.',
    price: 'Inscription gratuite',
    location: 'En ligne · Diffusion en direct',
    image: IMAGES.communitySecondary,
    sectionHeading: 'Découvrez ProScout AI en action',
    description:
      'Rejoignez notre équipe produit pour une démonstration complète du marquage vidéo automatisé, de la notation des profils et des listes de suivi. Posez vos questions en direct lors de la session Q&R.',
    subHeading: 'Au programme',
    details:
      'Importation de données en temps réel, grilles d’évaluation sur mesure et exportation de rapports complets en un clic.',
  },
  {
    slug: 'analytics-summit-2026',
    category: 'Atelier',
    date: '24 octobre 2026',
    fullDate: 'Samedi 24 octobre 2026',
    title: 'Atelier Analyse de Performance',
    summary: 'Apprenez comment les cellules de recrutement combinent métriques vidéo et indicateurs générés par l’IA.',
    price: 'Gratuit pour Pro & Équipe',
    location: 'En ligne · Atelier interactif',
    image: IMAGES.featureReports,
    sectionHeading: 'Le scouting piloté par la donnée',
    description:
      'Un atelier pratique conçu pour les scouts, analystes et directeurs sportifs qui souhaitent transformer des flux bruts en profils de joueurs clairs et exploitables.',
    subHeading: 'Format',
    details:
      'Trois modules guidés avec jeux de données d’exemple, comparaisons de modèles en direct et modèles téléchargeables.',
  },
  {
    slug: 'proscout-combine-showcase',
    category: 'Showcase',
    date: '7 novembre 2026',
    fullDate: 'Samedi 7 novembre 2026',
    title: 'ProScout Talent Showcase',
    summary: 'Une journée d’évaluation réunissant de jeunes talents, des scouts partenaires et des directeurs de recrutement.',
    price: 'Sur invitation & partenaires',
    location: 'Hybride · Diffusion mondiale',
    image: IMAGES.heroSideRight,
    sectionHeading: 'Évaluation en temps réel',
    description:
      'Chaque profil est suivi, indexé et évalué en direct grâce à ProScout AI, offrant aux organisations partenaires un accès immédiat à des métriques vérifiées.',
    subHeading: 'Pour qui',
    details:
      'Directeurs de recrutement, analystes de clubs et agences recherchant des données fiables et comparables.',
  },
  {
    slug: 'proscout-annual-summit',
    category: 'Conférence',
    date: '21 novembre 2026',
    fullDate: 'Samedi 21 novembre 2026',
    title: 'ProScout AI Summit',
    summary: 'Notre événement annuel phare dévoilant la nouvelle génération de modèles prédictifs et les nouveautés de la plateforme.',
    price: 'Inscription ouverte',
    location: 'En ligne & pôles partenaires',
    image: IMAGES.heroMain,
    sectionHeading: 'L’avenir du scouting',
    description:
      'Conférences, démonstrations de performance en direct et annonces produit par les équipes d’ingénierie et d’intelligence sportive de ProScout AI.',
    subHeading: 'Inclus avec le pass',
    details:
      'Accès complet aux conférences, invitations bêta aux nouveaux modules IA et échanges directs avec l’équipe produit.',
  },
  {
    slug: 'community-office-hours',
    category: 'Communauté',
    date: '5 décembre 2026',
    fullDate: 'Samedi 5 décembre 2026',
    title: 'Session ouverte Réseau de Scouts',
    summary: 'Un rendez-vous ouvert aux utilisateurs de ProScout AI pour partager leurs méthodes et comparer leurs résultats.',
    price: 'Gratuit pour tous',
    location: 'En ligne · Salle communauté',
    image: IMAGES.featureNetwork,
    sectionHeading: 'Construit avec nos utilisateurs',
    description:
      'Échangez directement avec d’autres scouts et nos ingénieurs pour explorer les intégrations sur mesure, l’API et les prochaines sorties.',
    subHeading: 'Questions ouvertes',
    details:
      'Apportez vos défis de recrutement et découvrez comment d’autres équipes les résolvent avec ProScout AI.',
  },
];

export interface BlogPost {
  slug: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  intro: string;
  sections: { heading: string; body: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'five-metrics-modern-scouts-track',
    category: 'Guide Scouting',
    date: '28 octobre 2026',
    title: 'Les 5 indicateurs clés que tout scout moderne doit suivre',
    excerpt:
      'Un meilleur recrutement commence par regarder au-delà des actions spectaculaires pour mesurer la régularité, la vitesse de décision et l’impact sans ballon.',
    image: IMAGES.demoFeature,
    intro:
      'Le scouting traditionnel repose beaucoup sur la prise de notes manuelle et l’intuition, mais quelques indicateurs structurés rendent l’évaluation bien plus fiable.',
    sections: [
      {
        heading: '1. La régularité sous pression',
        body: 'Analysez comment le niveau de performance tient dans les moments décisifs plutôt que de ne retenir que les meilleurs extraits.',
      },
      {
        heading: '2. Vitesse de prise de décision',
        body: 'La rapidité avec laquelle un profil lit le jeu sépare souvent les bons joueurs des talents capables d’évoluer au plus haut niveau.',
      },
      {
        heading: '3. La courbe de progression',
        body: 'Comparer l’évolution mois après mois révèle une dynamique ascendante avant même que le reste du marché ne s’en aperçoive.',
      },
    ],
  },
  {
    slug: 'proscout-ai-v2-engine-release',
    category: 'Nouveauté Produit',
    date: '21 octobre 2026',
    title: 'Le moteur ProScout AI v2.0 est déployé sur tous les espaces',
    excerpt:
      'Les équipes bénéficient désormais d’une indexation vidéo plus rapide, de comparaisons affinées et de rapports générés en quelques secondes.',
    image: IMAGES.featureDiscovery,
    intro:
      'Au cours du mois dernier, notre équipe technique a déployé une mise à jour majeure du moteur d’analyse ProScout AI.',
    sections: [
      {
        heading: 'Ce que cela change',
        body: 'Une indexation plus rapide signifie que vos scouts passent moins de temps à découper des séquences et plus de temps à évaluer les profils prioritaires.',
      },
    ],
  },
  {
    slug: 'building-collaborative-scouting-pipelines',
    category: 'Méthodes',
    date: '14 octobre 2026',
    title: 'Comment structurer un pipeline de scouting collaboratif plus rapide',
    excerpt:
      'Le recrutement est un travail d’équipe. Des grilles communes et des shortlists en direct gardent analystes et décideurs alignés.',
    image: IMAGES.featureReports,
    intro:
      'Les meilleures cellules de recrutement travaillent rarement en silo. Elles valident leurs critères d’évaluation avant même de bâtir la première shortlist.',
    sections: [
      {
        heading: 'Standardiser les critères d’évaluation',
        body: 'Définissez des attributs pondérés communs afin que chaque scout note les profils sur la même échelle.',
      },
      {
        heading: 'Partager des listes en temps réel',
        body: 'Au lieu de tableurs figés, centralisez vos séquences, notes et scores IA dans un pipeline unique et vivant.',
      },
    ],
  },
  {
    slug: 'inside-the-proscout-summit',
    category: 'Événements',
    date: '30 septembre 2026',
    title: 'Dans les coulisses du ProScout AI Summit : le programme',
    excerpt:
      'Notre événement annuel rassemble scouts, analystes et ingénieurs pour une journée de démonstrations et de retours d’expérience.',
    image: IMAGES.heroMain,
    intro:
      'Le ProScout AI Summit se tiendra le 21 novembre 2026 pour présenter la nouvelle génération d’outils de détection automatisée.',
    sections: [
      {
        heading: 'À quoi s’attendre',
        body: 'Comparatifs de modèles en direct, études de cas réelles et ateliers pratiques avec notre équipe produit.',
      },
      {
        heading: 'Comment participer',
        body: 'Rendez-vous sur la page Événements pour réserver votre place gratuitement.',
      },
    ],
  },
  {
    slug: 'how-one-team-cut-scouting-time-in-half',
    category: 'Étude de cas',
    date: '16 septembre 2026',
    title: 'Comment une cellule de recrutement a réduit de 60 % son temps d’analyse vidéo',
    excerpt:
      'En automatisant le premier tri avec ProScout AI, ses analystes se sont concentrés à 100 % sur les profils prioritaires.',
    image: IMAGES.storyLarge,
    intro:
      'Le visionnage manuel ralentissait chaque fenêtre de recrutement pour cette équipe de cinq analystes.',
    sections: [
      {
        heading: 'Automatiser le premier filtre',
        body: 'ProScout AI a indexé les flux entrants pendant la nuit et fait remonter les profils les plus alignés avec leurs critères.',
      },
      {
        heading: 'Le résultat',
        body: 'Les analystes ont évalué trois fois plus de profils tout en divisant par deux le temps passé sur le découpage manuel.',
      },
    ],
  },
];

export const MEMBERSHIP_PLANS = [
  {
    name: 'Starter',
    price: '39 €',
    period: '/ mois',
    description: 'Pour les scouts indépendants qui veulent des évaluations IA rapides et structurées.',
    features: [
      'Jusqu’à 25 rapports IA par mois',
      'Tableau de bord d’analyse essentiel',
      'Gestion de shortlists & listes de suivi',
      'Export standard (PDF / CSV)',
    ],
    cta: 'Choisir Starter',
    featured: false,
  },
  {
    name: 'Pro',
    price: '69 €',
    period: '/ mois',
    description: 'Pour les scouts et analystes actifs qui veulent une automatisation complète.',
    features: [
      'Rapports de profils IA illimités',
      'Indexation & découpage vidéo automatisés',
      'Grilles de notation et comparatifs sur mesure',
      'Traitement IA prioritaire',
    ],
    cta: 'Choisir Pro',
    featured: true,
  },
  {
    name: 'Équipe',
    price: '99 €',
    period: '/ mois',
    description: 'Pour les clubs et cellules de recrutement jusqu’à 5 utilisateurs.',
    features: [
      'Espace partagé (jusqu’à 5 accès)',
      'Shortlists collaboratives & notes en direct',
      'Intégrations API & webhooks',
      'Accompagnement à la mise en place dédié',
    ],
    cta: 'Choisir Équipe',
    featured: false,
  },
];

export const DEMO_PACKAGES = [
  {
    name: 'Visite guidée',
    rate: 'Gratuit · 20 min',
    rateShort: 'Gratuit · session de 20 min',
    description:
      'Une démonstration rapide et ciblée de ProScout AI adaptée à votre méthode de scouting actuelle.',
    image: IMAGES.featureDiscovery,
  },
  {
    name: 'Essai Équipe',
    rate: 'Essai gratuit 14 jours',
    rateShort: '14 jours d’accès complet',
    description:
      'Testez ProScout AI avec vos propres données, créez vos grilles et générez vos premiers rapports IA.',
    image: IMAGES.storyLarge,
  },
  {
    name: 'Déploiement Entreprise',
    rate: 'Sur mesure',
    rateShort: 'Accompagnement dédié',
    description:
      'Intégration API complète, calibrage sur mesure des modèles et espace multi-équipes.',
    image: IMAGES.heroMain,
  },
];

export const TEAM_MEMBERS = {
  leadership: [
    {
      name: 'Daniel Brooks',
      role: 'Co-fondateur & CEO',
      bio: 'Pilote la vision produit de ProScout AI avec pour objectif de rendre l’intelligence de détection accessible à chaque équipe.',
      image: IMAGES.storySmall,
    },
    {
      name: 'Sofia Martinez',
      role: 'Directrice des Opérations',
      bio: 'Supervise la réussite client, l’accompagnement des partenaires et le bon fonctionnement quotidien des espaces.',
      image: IMAGES.testimonialAvatar,
    },
  ],
  departments: [
    {
      name: 'Marco Silva',
      role: 'Architecte IA Principal',
      bio: 'Conçoit les modèles de vision par ordinateur et de notation prédictive au cœur de ProScout AI.',
      image: IMAGES.featureAnalytics,
    },
    {
      name: 'Ava Chen',
      role: 'Directrice Produit',
      bio: 'Façonne l’interface de scouting, les workflows de shortlist et les rapports à partir des retours d’analystes.',
      image: IMAGES.featureNetwork,
    },
    {
      name: 'Ethan Cole',
      role: 'Responsable Partenariats',
      bio: 'Connecte clubs, agences et événements à l’écosystème ProScout AI.',
      image: IMAGES.featureReports,
    },
  ],
  specialists: [
    {
      name: 'Lucas Rivera',
      role: 'Analyste Scouting Senior',
      bio: 'Spécialisé dans la traduction des indicateurs tactiques en grilles d’évaluation IA calibrées.',
      image: IMAGES.demoFeature,
    },
    {
      name: 'Nina Patel',
      role: 'Responsable Data Science',
      bio: 'Développe les modèles de référence et les indicateurs de régularité sur de multiples championnats.',
      image: IMAGES.communitySecondary,
    },
    {
      name: 'Oliver Grant',
      role: 'Ingénieur Solutions',
      bio: 'Aide les équipes à connecter ProScout AI à leurs flux vidéo, CRM et bases analytiques.',
      image: IMAGES.heroSideLeft,
    },
  ],
};

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Clock,
  CheckCircle2,
  Calendar,
  Users,
  Sparkles,
  Award,
  Zap,
  ShieldCheck,
  Cpu,
  ArrowUpRight,
  Quote,
} from 'lucide-react';
import {
  IMAGES,
  EVENTS,
  BLOG_POSTS,
  MEMBERSHIP_PLANS,
} from '../data/siteData';
import {
  Eyebrow,
  PillButton,
  TornEdge,
  ScoutRadarIcon,
  Reveal,
} from '../components/UI';

const WHY_FEATURES = [
  {
    num: '01',
    title: 'Indexation vidéo & stats instantanée',
    text: 'Transformez des heures de matchs bruts en séquences recherchables et moments clés en quelques minutes.',
    icon: Cpu,
    dark: false,
  },
  {
    num: '02',
    title: 'Notation calibrée sur votre système',
    text: 'Des grilles d’évaluation sur mesure bâties autour des critères exacts que votre équipe recherche.',
    icon: Award,
    dark: true,
  },
  {
    num: '03',
    title: 'Un réseau de scouting connecté',
    text: 'Partagez des shortlists en direct, synchronisez les notes et alignez vos décisions plus vite.',
    icon: Users,
    dark: false,
  },
  {
    num: '04',
    title: 'Rapports exécutifs en un clic',
    text: 'Exportez des dossiers visuels clairs et prêts pour les coachs, directeurs et décideurs.',
    icon: ShieldCheck,
    dark: false,
  },
];

const HOME_SERVICES = [
  {
    num: '01',
    title: 'Détection de Talents IA',
    text: 'Analysez les championnats, événements et flux entrants pour repérer les profils à fort potentiel.',
    cta: 'Découvrir',
    to: '/court',
    image: IMAGES.featureDiscovery,
  },
  {
    num: '02',
    title: 'Analyse de Performance',
    text: 'Suivez la régularité, la vitesse de décision et la progression dans le temps grâce aux repères IA.',
    cta: 'Voir les métriques',
    to: '/services',
    image: IMAGES.featureAnalytics,
  },
  {
    num: '03',
    title: 'Rapports Automatisés',
    text: 'Générez des dossiers structurés avec extraits vidéo, graphiques radar et points de vigilance.',
    cta: 'Voir les rapports',
    to: '/events',
    image: IMAGES.featureReports,
  },
  {
    num: '04',
    title: 'Espaces Équipe',
    text: 'Collaborez en temps réel avec des listes de suivi partagées et un pipeline de recrutement unifié.',
    cta: 'Voir les tarifs',
    to: '/join',
    image: IMAGES.featureNetwork,
  },
];

export function HomePage() {
  const upcomingEvents = EVENTS.slice(0, 3);
  const latestPosts = BLOG_POSTS.slice(0, 3);

  return (
    <div className="overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="bg-[#111111] text-white pt-10 md:pt-16">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <Eyebrow text="La plateforme ProScout AI" onDark />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-5 font-display text-5xl sm:text-7xl md:text-[84px] leading-[0.94] tracking-tight text-white"
            >
              Détectez Plus Vite. Repérez les Talents. Prenez l’Avance.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-5 mx-auto max-w-2xl text-base sm:text-lg text-white/80 leading-relaxed"
            >
              Conçu pour les scouts, analystes et cellules de recrutement modernes. ProScout AI transforme la vidéo brute et les données de performance en analyses instantanées et objectives pour ne manquer aucun talent.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
            >
              <PillButton to="/court" label="Demander une démo" tag="IA" variant="primary" />
              <PillButton to="/join" label="Voir les tarifs" tag="Offres" variant="light" />
            </motion.div>
          </div>

          {/* Hero Collage */}
          <div className="relative mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28 }}
              className="hidden md:block md:col-span-3 pb-6"
            >
              <div className="overflow-hidden rounded-2xl border border-white/15 aspect-[4/3] shadow-xl">
                <img
                  src={IMAGES.heroSideLeft}
                  alt="Radar de performance ProScout AI"
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="relative md:col-span-6"
            >
              <div className="overflow-hidden rounded-3xl border border-white/15 aspect-[4/3] sm:aspect-[16/11] shadow-2xl">
                <img
                  src={IMAGES.heroMain}
                  alt="Tableau de bord ProScout AI"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="absolute -top-4 left-4 sm:left-6 flex items-center gap-3 rounded-2xl bg-[#050505]/95 backdrop-blur-md border border-white/15 px-4 py-2.5 shadow-xl">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ff5c1a] text-[#0a0a0a]">
                  <Clock className="h-4 w-4" />
                </span>
                <div className="text-left">
                  <div className="text-[11px] uppercase tracking-wider text-white/65 font-semibold">
                    Moteur IA
                  </div>
                  <div className="text-sm font-bold text-white">Analyse en direct 24/7</div>
                </div>
              </div>

              <motion.div
                animate={{ rotate: [0, 8, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -right-2 sm:right-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#050505] border-2 border-[#ff5c1a] shadow-xl"
              >
                <ScoutRadarIcon className="h-8 w-8" />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34 }}
              className="hidden md:block md:col-span-3 pb-6"
            >
              <div className="overflow-hidden rounded-2xl border border-white/15 aspect-[4/3] shadow-xl">
                <img
                  src={IMAGES.heroSideRight}
                  alt="Découpage vidéo automatisé ProScout AI"
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </div>

          {/* Hero Stats */}
          <div className="mt-10 pb-14 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { num: '10x', label: 'Analyse vidéo plus rapide' },
              { num: '50K+', label: 'Profils indexés' },
              { num: '99,2%', label: 'Précision des données' },
            ].map((stat, idx) => (
              <Reveal key={stat.label} delay={idx * 0.08}>
                <div className="rounded-2xl bg-[#050505] border border-white/15 px-6 py-5 flex items-center justify-between">
                  <span className="font-display text-4xl sm:text-5xl text-[#ff5c1a]">
                    {stat.num}
                  </span>
                  <span className="text-sm font-medium text-white/85">{stat.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <TornEdge fill="#ffffff" />
      </section>

      {/* 2. MARQUEE STRIP */}
      <section className="bg-white py-6 border-b border-[#0a0a0a]/10 overflow-hidden">
        <div className="animate-marquee items-center gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex items-center gap-8 shrink-0">
              <span className="font-display text-2xl sm:text-3xl text-[#111111] tracking-wide">
                Scouting de précision propulsé par l’IA
              </span>
              <ScoutRadarIcon className="h-6 w-6 shrink-0" />
              <span className="font-display text-2xl sm:text-3xl text-[#0a0a0a] tracking-wide">
                Détecter · Évaluer · Recruter
              </span>
              <Sparkles className="h-5 w-5 text-[#111111] shrink-0" />
            </div>
          ))}
        </div>
      </section>

      {/* 3. OUR STORY */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <Eyebrow text="Pourquoi ProScout AI" />
            <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl leading-[0.95] text-[#0a0a0a]">
              Conçu pour les Équipes Modernes.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#52525b] leading-relaxed">
              ProScout AI est né d’un objectif simple : supprimer les heures manuelles passées à trier des vidéos et des tableurs dispersés. Nous réunissons vision par ordinateur, métriques automatisées et outils collaboratifs pour concentrer vos décisions sur l’essentiel.
            </p>
            <div className="mt-8">
              <PillButton to="/about" label="Découvrir ProScout AI" tag="À propos" variant="dark" />
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-7 overflow-hidden rounded-3xl aspect-[4/5] shadow-md">
                <img
                  src={IMAGES.storyLarge}
                  alt="Analyste utilisant ProScout AI"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="col-span-5 flex flex-col gap-4">
                <div className="overflow-hidden rounded-2xl aspect-[4/3] shadow-md">
                  <img
                    src={IMAGES.storySmall}
                    alt="Pipeline de scouting ProScout AI"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="rounded-2xl bg-[#f4f4f5] border border-[#0a0a0a]/10 p-5">
                  <div className="font-display text-3xl sm:text-4xl text-[#111111]">50K+</div>
                  <div className="mt-1 text-xs sm:text-sm font-medium text-[#52525b]">
                    Profils analysés
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. WHY PROSCOUT AI */}
      <section className="bg-[#f4f4f5] py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <Reveal className="max-w-2xl">
            <Eyebrow text="Atouts Clés" />
            <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl leading-[0.95] text-[#0a0a0a]">
              Tout ce qu’il faut pour Recruter avec Certitude.
            </h2>
            <p className="mt-4 text-base text-[#52525b] leading-relaxed">
              De l’extraction automatique des séquences aux shortlists collaboratives, chaque brique de ProScout AI est pensée pour la rapidité et la clarté.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_FEATURES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.num} delay={idx * 0.07}>
                  <div
                    className={`h-full rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 ${
                      item.dark
                        ? 'bg-[#111111] text-white shadow-lg'
                        : 'bg-white text-[#0a0a0a] border border-[#0a0a0a]/10'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                          item.dark
                            ? 'bg-[#ff5c1a] text-[#0a0a0a]'
                            : 'bg-[#f4f4f5] text-[#111111]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span
                        className={`font-display text-2xl ${
                          item.dark ? 'text-[#ff5c1a]' : 'text-[#0a0a0a]/25'
                        }`}
                      >
                        {item.num}
                      </span>
                    </div>

                    <div className="mt-10">
                      <h3 className="font-display text-2xl leading-tight">
                        {item.title}
                      </h3>
                      <p
                        className={`mt-2.5 text-sm leading-relaxed ${
                          item.dark ? 'text-white/75' : 'text-[#52525b]'
                        }`}
                      >
                        {item.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CORE FEATURES */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <Eyebrow text="Capacités de la plateforme" />
              <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl leading-[0.95] text-[#0a0a0a]">
                De Meilleures Décisions Grâce à de Meilleures Données.
              </h2>
            </div>
            <PillButton to="/services" label="Toutes les fonctionnalités" tag="Voir" variant="dark" />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOME_SERVICES.map((svc, idx) => (
              <Reveal key={svc.num} delay={idx * 0.07}>
                <Link
                  to={svc.to}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#0a0a0a]/10 bg-[#f4f4f5] transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-[#111111]/60">
                        {svc.num}
                      </span>
                      <h3 className="mt-1 font-display text-2xl text-[#0a0a0a]">
                        {svc.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#52525b] leading-relaxed">
                        {svc.text}
                      </p>
                    </div>
                    <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] group-hover:gap-2.5 transition-all">
                      <span>{svc.cta}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. DEMO / WORKSPACE FEATURE (DARK) */}
      <section className="bg-[#111111] text-white relative">
        <TornEdge fill="#111111" flip />
        <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-white/15 aspect-[4/5] max-h-[540px] w-full shadow-2xl">
              <img
                src={IMAGES.demoFeature}
                alt="Workflow ProScout AI"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <Eyebrow text="Mise en place rapide" onDark />
            <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl leading-[0.95] text-white">
              Importez vos Vidéos. Obtenez vos Analyses en Quelques Minutes.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-white/80 leading-relaxed">
              Connectez vos flux vidéo ou sources de données, choisissez votre grille d’évaluation et laissez ProScout AI classer les profils, extraire les clips clés et générer vos fiches comparatives.
            </p>

            <ul className="mt-7 space-y-3.5">
              {[
                'Compatible flux en direct, vidéos de match et fichiers CSV',
                'Notation pondérée sur mesure selon votre projet',
                'Export en un clic vers PDF ou votre CRM / Slack',
              ].map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-white/90">
                  <CheckCircle2 className="h-5 w-5 text-[#ff5c1a] shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base">{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <PillButton
                to="/court"
                label="Demander une démo"
                tag="Réserver"
                variant="primary"
              />
            </div>
          </Reveal>
        </div>
        <TornEdge fill="#ffffff" />
      </section>

      {/* 7. INTELLIGENCE ENGINE */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            <Eyebrow text="Intelligence IA" />
            <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl leading-[0.95] text-[#0a0a0a]">
              Repérez le Potentiel Avant Tout le Monde.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#52525b] leading-relaxed">
              De la détection initiale à la comparaison poste pour poste, ProScout AI transforme des signaux complexes en décisions de recrutement claires et argumentées.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                'Marquage vidéo automatisé',
                'Prédiction d’adéquation au rôle',
                'Comparatifs côte à côte',
                'Alertes de progression & forme',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl bg-[#f4f4f5] px-4 py-3 text-sm font-medium text-[#0a0a0a]"
                >
                  <Zap className="h-4 w-4 text-[#111111] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <PillButton to="/services" label="Explorer les modules" tag="IA" variant="dark" />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 order-1 lg:order-2 relative">
            <div className="overflow-hidden rounded-3xl aspect-[4/5] max-h-[540px] w-full shadow-lg">
              <img
                src={IMAGES.featureAnalytics}
                alt="Moteur analytique ProScout AI"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute bottom-5 left-5 rounded-2xl bg-[#111111] text-white px-5 py-4 shadow-xl border border-white/15">
              <div className="font-display text-3xl text-[#ff5c1a]">60%</div>
              <div className="text-xs font-medium text-white/85">De temps d’analyse en moins</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. EVENTS & KEYNOTE */}
      <section className="bg-[#f4f4f5] py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-3xl bg-[#111111] text-white grid grid-cols-1 lg:grid-cols-12 shadow-xl">
              <div className="p-8 sm:p-10 md:p-12 lg:col-span-7 flex flex-col justify-between">
                <div>
                  <Eyebrow text="Événement à la une" onDark />
                  <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl leading-[0.95]">
                    ProScout AI Summit
                  </h2>
                  <p className="mt-4 text-base text-white/80 leading-relaxed max-w-xl">
                    Notre rendez-vous annuel dédié aux nouveaux modèles prédictifs, benchmarks en direct et retours d’expérience de nos partenaires.
                  </p>
                  <div className="mt-6 space-y-2.5 text-sm text-white/90">
                    <div className="flex items-center gap-2.5">
                      <Calendar className="h-4 w-4 text-[#ff5c1a]" />
                      <span>Samedi 21 novembre 2026</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Users className="h-4 w-4 text-[#ff5c1a]" />
                      <span>Démos en direct, tables rondes &amp; Q&amp;R</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Award className="h-4 w-4 text-[#ff5c1a]" />
                      <span>Inscription ouverte à toutes les équipes</span>
                    </div>
                  </div>
                </div>
                <div className="mt-8">
                  <PillButton
                    to="/events"
                    label="Tous les événements"
                    tag="Live"
                    variant="primary"
                  />
                </div>
              </div>
              <div className="lg:col-span-5 min-h-[260px]">
                <img
                  src={IMAGES.heroMain}
                  alt="ProScout AI Summit"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          <div className="mt-16">
            <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Eyebrow text="Agenda" />
                <h3 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl text-[#0a0a0a]">
                  Prochaines Sessions
                </h3>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#111111] border border-[#0a0a0a]/10">
                <span className="font-display text-base">4</span>
                <span>Formats en direct</span>
              </div>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
              {upcomingEvents.map((ev, idx) => (
                <Reveal key={ev.slug} delay={idx * 0.08}>
                  <Link
                    to={`/events/${ev.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white border border-[#0a0a0a]/10 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={ev.image}
                        alt={ev.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#111111]">
                          <span>{ev.category}</span>
                          <span className="text-[#52525b]">{ev.date}</span>
                        </div>
                        <h4 className="mt-2 font-display text-2xl text-[#0a0a0a]">
                          {ev.title}
                        </h4>
                        <p className="mt-2 text-sm text-[#52525b] leading-relaxed">
                          {ev.summary}
                        </p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-[#0a0a0a]/10 flex items-center justify-between text-sm">
                        <span className="font-semibold text-[#0a0a0a]">{ev.price}</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#111111] group-hover:gap-2 transition-all">
                          Voir les détails <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. SCOUT NETWORK */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-7 overflow-hidden rounded-3xl aspect-[4/5] shadow-md">
                <img
                  src={IMAGES.featureNetwork}
                  alt="Réseau de scouts ProScout AI"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="col-span-5 overflow-hidden rounded-3xl aspect-[3/4] shadow-md mt-10">
                <img
                  src={IMAGES.communitySecondary}
                  alt="Collaboration scouting"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <Eyebrow text="Réseau de Scouts" />
            <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl leading-[0.95] text-[#0a0a0a]">
              Alignez Toute Votre Cellule de Recrutement.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#52525b] leading-relaxed">
              Permettez aux scouts, analystes et décideurs de travailler depuis une source unique. Partagez vos listes, comparez vos notes et suivez chaque cible jusqu’à la signature.
            </p>
            <ul className="mt-7 space-y-3">
              {[
                'Shortlists et listes de suivi partagées',
                'Permissions par rôle et commentaires en direct',
                'Partage instantané des rapports aux décideurs',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-[#0a0a0a] font-medium">
                  <CheckCircle2 className="h-5 w-5 text-[#111111] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <PillButton to="/community" label="Découvrir le réseau" tag="Rejoindre" variant="dark" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. TESTIMONIAL */}
      <section className="bg-[#f4f4f5] py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-5">
            <Eyebrow text="Approuvé par les équipes" />
            <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl leading-[0.95] text-[#0a0a0a]">
              Plus Rapide. Plus Précis.
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white p-5 border border-[#0a0a0a]/10">
                <div className="font-display text-4xl text-[#111111]">50K+</div>
                <div className="mt-1 text-xs font-medium text-[#52525b]">Profils indexés</div>
              </div>
              <div className="rounded-2xl bg-white p-5 border border-[#0a0a0a]/10">
                <div className="font-display text-4xl text-[#111111]">60%</div>
                <div className="mt-1 text-xs font-medium text-[#52525b]">De temps gagné</div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-3xl bg-[#111111] text-white p-8 sm:p-10 md:p-12 shadow-xl">
              <Quote className="h-9 w-9 text-[#ff5c1a]" />
              <blockquote className="mt-5 text-xl sm:text-2xl font-medium leading-relaxed text-white">
                « ProScout AI a divisé notre temps de visionnage par deux. Nos analystes se concentrent enfin sur les profils à fort potentiel plutôt que sur le découpage manuel. »
              </blockquote>
              <div className="mt-8 flex items-center gap-4">
                <img
                  src={IMAGES.testimonialAvatar}
                  alt="Maya Bennett"
                  className="h-14 w-14 rounded-full object-cover border-2 border-[#ff5c1a]"
                />
                <div>
                  <div className="font-display text-xl text-white">Maya Bennett</div>
                  <div className="text-xs text-white/70">Responsable Recrutement &amp; Data</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 11. PRICING */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <Eyebrow text="Tarifs" />
              <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl leading-[0.95] text-[#0a0a0a]">
                Des Offres Simples pour Chaque Équipe.
              </h2>
              <p className="mt-4 text-base text-[#52525b] leading-relaxed">
                Démarrez en tant que scout indépendant ou déployez ProScout AI à l’échelle de votre organisation.
              </p>
            </div>
            <PillButton to="/join" label="Comparer les offres" tag="Tarifs" variant="dark" />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {MEMBERSHIP_PLANS.map((plan, idx) => (
              <Reveal key={plan.name} delay={idx * 0.08}>
                <div
                  className={`h-full rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 ${
                    plan.featured
                      ? 'bg-[#111111] text-white shadow-xl'
                      : 'bg-[#f4f4f5] text-[#0a0a0a] border border-[#0a0a0a]/10'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-2xl">{plan.name}</h3>
                      {plan.featured && (
                        <span className="rounded-full bg-[#ff5c1a] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0a0a0a]">
                          Populaire
                        </span>
                      )}
                    </div>
                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span
                        className={`font-display text-5xl ${
                          plan.featured ? 'text-[#ff5c1a]' : 'text-[#111111]'
                        }`}
                      >
                        {plan.price}
                      </span>
                      <span
                        className={`text-sm ${
                          plan.featured ? 'text-white/70' : 'text-[#52525b]'
                        }`}
                      >
                        {plan.period}
                      </span>
                    </div>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        plan.featured ? 'text-white/80' : 'text-[#52525b]'
                      }`}
                    >
                      {plan.description}
                    </p>

                    <ul className="mt-6 space-y-3 pt-6 border-t border-current/15">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2
                            className={`h-4 w-4 shrink-0 mt-0.5 ${
                              plan.featured ? 'text-[#ff5c1a]' : 'text-[#111111]'
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <PillButton
                      to="/court"
                      label={plan.cta}
                      tag="Go"
                      variant={plan.featured ? 'primary' : 'dark'}
                      className="w-full"
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 12. INSIGHTS / BLOG */}
      <section className="bg-[#f4f4f5] py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <Eyebrow text="Ressources" />
              <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl leading-[0.95] text-[#0a0a0a]">
                Le Playbook ProScout AI.
              </h2>
              <p className="mt-3 text-base text-[#52525b]">
                Méthodes de scouting, nouveautés produit et études de cas d’équipes de recrutement.
              </p>
            </div>
            <PillButton to="/blog" label="Lire tous les articles" tag="Blog" variant="dark" />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
            {latestPosts.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 0.08}>
                <Link
                  to={`/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white border border-[#0a0a0a]/10 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#111111]">
                      <span>{post.category}</span>
                      <span className="text-[#52525b]">{post.date}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-2xl leading-tight text-[#0a0a0a] group-hover:text-[#111111] transition-colors">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#52525b] leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FINAL CTA */}
      <section className="bg-[#111111] text-white py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8 text-center">
          <Reveal className="mx-auto max-w-2xl">
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl leading-[0.94] text-white">
              Votre Prochaine Pépite Vous Attend.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-white/80 leading-relaxed">
              Lancez votre espace ProScout AI, importez votre premier match ou réservez une démonstration en direct avec notre équipe.
            </p>
            <div className="mt-8 flex justify-center">
              <PillButton to="/court" label="Commencer" tag="Go" variant="primary" />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { IMAGES } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { Eyebrow, PillButton, Reveal } from '../components/UI';
import { FaqAccordion } from '../components/FaqAccordion';

const ALL_FEATURES = [
  {
    num: '01',
    title: 'Détection de Talents IA',
    text: 'Analysez automatiquement les matchs et bases de données pour faire ressortir les profils alignés avec vos critères.',
    cta: 'Demander une démo',
    to: '/court',
    image: IMAGES.featureDiscovery,
  },
  {
    num: '02',
    title: 'Analyse de Performance',
    text: 'Mesurez la régularité, la vitesse de décision et la progression dans le temps avec des repères IA calibrés.',
    cta: 'Voir les tarifs',
    to: '/join',
    image: IMAGES.featureAnalytics,
  },
  {
    num: '03',
    title: 'Rapports Automatisés',
    text: 'Générez des dossiers complets avec séquences vidéo, graphiques radar et indicateurs de risque.',
    cta: 'Réserver une démo',
    to: '/court',
    image: IMAGES.featureReports,
  },
  {
    num: '04',
    title: 'Indexation Vidéo & Clips',
    text: 'Accédez directement aux actions décisives sans passer des heures à visionner des matchs entiers.',
    cta: 'Contacter l’équipe',
    to: '/contact',
    image: IMAGES.storySmall,
  },
  {
    num: '05',
    title: 'Grilles de Notation sur Mesure',
    text: 'Pondérez exactement les attributs tactiques, physiques ou techniques qui comptent pour votre projet.',
    cta: 'Explorer le réseau',
    to: '/community',
    image: IMAGES.heroSideLeft,
  },
  {
    num: '06',
    title: 'API & Synchronisation Data',
    text: 'Envoyez les analyses vérifiées de ProScout AI directement dans votre CRM, Notion ou base interne.',
    cta: 'Voir les événements',
    to: '/events',
    image: IMAGES.demoFeature,
  },
];

const FEATURE_FAQS = [
  {
    question: 'Faut-il des compétences techniques pour utiliser ProScout AI ?',
    answer: 'Pas du tout. ProScout AI est conçu pour les scouts et analystes : importez vos vidéos ou flux et obtenez vos résultats en quelques minutes.',
  },
  {
    question: 'Puis-je tester ProScout AI avant de m’abonner ?',
    answer: 'Oui, nous proposons un essai gratuit de 14 jours ainsi qu’une démonstration guidée de 20 minutes.',
  },
  {
    question: 'Puis-je personnaliser les critères de notation IA ?',
    answer: 'Oui ! Sur les offres Pro et Équipe, vous définissez vos propres grilles pondérées selon chaque poste ou rôle.',
  },
  {
    question: 'Le travail collaboratif en équipe est-il inclus ?',
    answer: 'Oui, les espaces Équipe incluent les shortlists partagées, les notes en direct et la gestion des permissions.',
  },
];

export function ServicesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Fonctionnalités"
        title="Tout pour un Scouting Plus Rapide et Plus Fiable."
        description="De l’indexation vidéo automatisée au scoring prédictif, ProScout AI réunit tout votre processus de recrutement sur une seule plateforme."
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <Reveal className="max-w-2xl">
            <Eyebrow text="Modules" />
            <h2 className="mt-4 font-display text-4xl sm:text-5xl text-[#0a0a0a]">
              Six Modules Clés dans ProScout AI.
            </h2>
            <p className="mt-3 text-base text-[#52525b]">
              Activez les modules dont vous avez besoin aujourd’hui et évoluez avec votre équipe.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ALL_FEATURES.map((svc, idx) => (
              <Reveal key={svc.num} delay={idx * 0.06}>
                <Link
                  to={svc.to}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl bg-[#f4f4f5] border border-[#0a0a0a]/10 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="aspect-[16/10] overflow-hidden">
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

      <section className="py-16 md:py-20 bg-[#111111] text-white">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <Eyebrow text="L'avantage ProScout AI" onDark />
            <h2 className="mt-4 font-display text-4xl sm:text-5xl">
              Pourquoi les Équipes Choisissent ProScout AI
            </h2>
            <div className="mt-7">
              <PillButton to="/court" label="Demander une démo" tag="Go" variant="primary" />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-3.5">
            {[
              'Premier tri vidéo et statistiques 10x plus rapide',
              'Notation objective réduisant les angles morts',
              'Grilles personnalisables pour chaque rôle et système',
              'Collaboration en temps réel entre scouts et dirigeants',
              'API flexible et exports PDF / CSV en un clic',
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl bg-[#050505] border border-white/10 px-5 py-4">
                <CheckCircle2 className="h-5 w-5 text-[#ff5c1a] shrink-0" />
                <span className="text-sm sm:text-base text-white/90">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#f4f4f5]">
        <div className="mx-auto max-w-[820px] px-5 md:px-8">
          <div className="text-center mb-10">
            <Eyebrow text="FAQ" />
            <h2 className="mt-3 font-display text-4xl text-[#0a0a0a]">
              Questions Fréquentes
            </h2>
            <p className="mt-2 text-sm text-[#52525b]">
              Tout ce qu’il faut savoir sur la plateforme ProScout AI.
            </p>
          </div>
          <FaqAccordion items={FEATURE_FAQS} />
        </div>
      </section>
    </div>
  );
}

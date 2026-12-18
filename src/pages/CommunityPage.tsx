import { IMAGES } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { Eyebrow, PillButton, Reveal } from '../components/UI';

const PROGRAMS = [
  {
    num: '01',
    title: 'Listes de suivi partagées',
    text: 'Gardez tous les scouts alignés grâce à des listes de suivi en direct, statuts et niveaux de priorité.',
  },
  {
    num: '02',
    title: 'Matching de profils par IA',
    text: 'Entrez un profil de référence et laissez ProScout AI trouver des talents similaires dans les bases mondiales.',
  },
  {
    num: '03',
    title: 'Notes collaboratives',
    text: 'Ajoutez des extraits horodatés et des observations directement dans le dossier de chaque joueur.',
  },
  {
    num: '04',
    title: 'Alertes automatisées',
    text: 'Recevez une notification dès qu’un profil suivi atteint un pic de performance ou un seuil clé.',
  },
  {
    num: '05',
    title: 'Accès par rôle',
    text: 'Contrôlez précisément ce que les analystes, responsables et dirigeants peuvent consulter ou exporter.',
  },
  {
    num: '06',
    title: 'Showcases partenaires',
    text: 'Accédez aux événements vérifiés et partenaires data au sein de l’écosystème ProScout AI.',
  },
];

export function CommunityPage() {
  return (
    <div>
      <PageHero
        eyebrow="Réseau de Scouts"
        title="Plus que des Données. Un Réseau Connecté."
        description="Réunissez scouts, analystes et décideurs dans un espace unique pensé pour la rapidité et la cohésion."
      />

      <section className="py-12 bg-white border-b border-[#0a0a0a]/10">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { num: '50K+', label: 'Profils indexés' },
            { num: '10x', label: 'Tri plus rapide' },
            { num: '99,2%', label: 'Précision modèle' },
            { num: '24/7', label: 'Suivi en continu' },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl bg-[#f4f4f5] p-6">
              <div className="font-display text-4xl text-[#111111]">{s.num}</div>
              <div className="mt-1 text-xs font-medium text-[#52525b]">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <Eyebrow text="Collaboration" />
            <h2 className="mt-4 font-display text-4xl sm:text-5xl text-[#0a0a0a]">
              Un Espace Pensé pour Toute l’Équipe.
            </h2>
            <p className="mt-5 text-base text-[#52525b] leading-relaxed">
              Le meilleur recrutement naît quand la donnée et le regard humain avancent ensemble. ProScout AI centralise clips, métriques et comptes rendus pour passer de la détection à la décision sans friction.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl aspect-[16/10] shadow-md">
              <img src={IMAGES.featureNetwork} alt="Réseau ProScout AI" className="h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#f4f4f5]">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <Reveal className="max-w-2xl">
            <Eyebrow text="Workflows" />
            <h2 className="mt-4 font-display text-4xl sm:text-5xl text-[#0a0a0a]">
              Six Façons de Collaborer.
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROGRAMS.map((p, idx) => (
              <Reveal key={p.num} delay={idx * 0.06}>
                <div className="h-full rounded-3xl bg-white p-7 border border-[#0a0a0a]/10 flex flex-col justify-between">
                  <span className="font-display text-3xl text-[#111111]/30">{p.num}</span>
                  <div className="mt-6">
                    <h4 className="font-display text-2xl text-[#0a0a0a]">{p.title}</h4>
                    <p className="mt-2.5 text-sm text-[#52525b] leading-relaxed">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[#111111] text-white">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <Eyebrow text="5 Déc. · Session ouverte" onDark />
            <h2 className="mt-4 font-display text-4xl sm:text-5xl">
              Benchmarks en Direct. Q&amp;R Ouverte.
            </h2>
            <p className="mt-4 text-base text-white/80">
              Rejoignez notre prochaine session ouverte pour voir comment les équipes configurent ProScout AI pour leurs pipelines.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <PillButton to="/events/community-office-hours" label="Voir l’événement" tag="5 Déc" variant="primary" />
            <PillButton to="/court" label="Demander une démo" tag="Go" variant="light" />
          </div>
        </div>
      </section>
    </div>
  );
}

import { IMAGES } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { Eyebrow, PillButton, Reveal } from '../components/UI';

const PILLARS = [
  {
    num: '01',
    title: 'Vitesse à grande échelle',
    text: 'Indexez des heures de matchs et des milliers de profils en quelques minutes au lieu de plusieurs semaines.',
  },
  {
    num: '02',
    title: 'Objectivité calibrée',
    text: 'Réduisez les angles morts grâce à des modèles de notation transparents alignés sur votre projet.',
  },
  {
    num: '03',
    title: 'Pensé pour la collaboration',
    text: 'Gardez scouts, analystes et décideurs synchronisés dans un espace partagé en temps réel.',
  },
  {
    num: '04',
    title: 'Confidentialité native',
    text: 'Vos données, grilles personnalisées et listes de suivi restent strictement isolées pour votre équipe.',
  },
];

const VALUES = [
  { title: 'Clarté avant tout', text: 'Transformer des signaux complexes en décisions claires.' },
  { title: 'Respect du métier', text: 'L’IA augmente le scout — elle ne remplace pas son œil.' },
  { title: 'Prendre de vitesse', text: 'Repérer les talents montants avant le marché.' },
  { title: 'Construire ensemble', text: 'Chaque module est façonné avec des analystes terrain.' },
];

export function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="À propos de ProScout AI"
        title="Conçu pour une Détection de Talents Plus Intelligente."
        description="ProScout AI réunit vision par ordinateur, analytique prédictive et outils collaboratifs pour ne manquer aucun talent."
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <Eyebrow text="Notre Mission" />
            <h2 className="font-display text-4xl sm:text-5xl text-[#0a0a0a]">
              Notre Mission. Votre Avantage Décisif.
            </h2>
            <p className="text-base text-[#52525b] leading-relaxed">
              Notre mission est d’offrir à chaque cellule de recrutement — du scout indépendant aux plus grandes organisations — des outils d’intelligence autrefois réservés aux plus gros budgets. En automatisant le tri répétitif, ProScout AI libère du temps pour l’essentiel : évaluer et décider.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { num: '10x', label: 'Plus rapide' },
                { num: '50K+', label: 'Profils' },
                { num: '99,2%', label: 'Précision' },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl bg-[#f4f4f5] p-4">
                  <div className="font-display text-3xl text-[#111111]">{s.num}</div>
                  <div className="text-xs font-medium text-[#52525b]">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl aspect-[4/3] shadow-md">
              <img src={IMAGES.storyLarge} alt="ProScout AI" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#f4f4f5]">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="max-w-2xl">
            <Eyebrow text="L'ADN ProScout AI" />
            <h2 className="mt-4 font-display text-4xl sm:text-5xl text-[#0a0a0a]">
              Quatre Piliers Sans Compromis.
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PILLARS.map((p, idx) => (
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

      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="max-w-2xl">
            <Eyebrow text="Nos Valeurs" />
            <h2 className="mt-4 font-display text-4xl sm:text-5xl text-[#0a0a0a]">
              Ce Qui Nous Anime.
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-2xl bg-[#111111] text-white p-6">
                <h4 className="font-display text-2xl text-[#ff5c1a]">{v.title}</h4>
                <p className="mt-2 text-sm text-white/80">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f4f4f5] text-center">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="font-display text-4xl sm:text-5xl text-[#0a0a0a]">
            Découvrez Ce Que ProScout AI Peut Faire Pour Votre Équipe.
          </h2>
          <p className="mt-3 text-base text-[#52525b]">
            Réservez une démonstration en direct ou lancez votre essai gratuit de 14 jours.
          </p>
          <div className="mt-7 flex justify-center">
            <PillButton to="/court" label="Demander une démo" tag="Go" variant="dark" />
          </div>
        </div>
      </section>
    </div>
  );
}

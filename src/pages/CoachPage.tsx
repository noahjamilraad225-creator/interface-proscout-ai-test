import { TEAM_MEMBERS } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { Eyebrow, PillButton, Reveal } from '../components/UI';

function TeamGrid({
  eyebrow,
  title,
  members,
}: {
  eyebrow: string;
  title: string;
  members: { name: string; role: string; bio: string; image: string }[];
}) {
  return (
    <div className="space-y-8">
      <div>
        <Eyebrow text={eyebrow} />
        <h2 className="mt-3 font-display text-4xl sm:text-5xl text-[#0a0a0a]">{title}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {members.map((m, idx) => (
          <Reveal key={m.name} delay={idx * 0.06}>
            <div className="h-full overflow-hidden rounded-3xl bg-[#f4f4f5] border border-[#0a0a0a]/10 flex flex-col">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={m.image} alt={m.name} className="h-full w-full object-cover" />
              </div>
              <div className="p-6 flex-1">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#111111]">
                  {m.role}
                </div>
                <h3 className="mt-1 font-display text-2xl text-[#0a0a0a]">{m.name}</h3>
                <p className="mt-2.5 text-sm text-[#52525b] leading-relaxed">{m.bio}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export function CoachPage() {
  return (
    <div>
      <PageHero
        eyebrow="Équipe"
        title="L’Équipe Derrière ProScout AI."
        description="Ingénieurs, data scientists et analystes unis pour bâtir une détection de talents plus rapide et plus précise."
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8 space-y-20">
          <TeamGrid eyebrow="Direction" title="Fondateurs &amp; Direction" members={TEAM_MEMBERS.leadership} />
          <TeamGrid eyebrow="Produit &amp; IA" title="Responsables de Pôles" members={TEAM_MEMBERS.departments} />
          <TeamGrid eyebrow="Spécialistes" title="Équipe Scouting &amp; Data" members={TEAM_MEMBERS.specialists} />
        </div>
      </section>

      <section className="py-16 bg-[#111111] text-white text-center">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="font-display text-4xl sm:text-5xl">
            Prêt à Moderniser Votre Scouting ?
          </h2>
          <p className="mt-4 text-base text-white/80">
            Réservez une démonstration en direct et échangez avec notre équipe produit.
          </p>
          <div className="mt-7 flex justify-center">
            <PillButton to="/court" label="Demander une démo" tag="Go" variant="primary" />
          </div>
        </div>
      </section>
    </div>
  );
}

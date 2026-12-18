import { CheckCircle2 } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { Eyebrow, PillButton, Reveal } from '../components/UI';
import { FaqAccordion } from '../components/FaqAccordion';

const PLAN_BENEFITS = [
  'Indexation vidéo et analytique automatisée par IA',
  'Grilles d’évaluation personnalisables par poste',
  'Alertes temps réel sur les profils suivis',
  'Export en un clic de dossiers PDF et CSV',
  'Shortlists collaboratives pour toute votre équipe',
];

const JOIN_FAQS = [
  {
    question: 'Puis-je tester ProScout AI avant de m’engager ?',
    answer: 'Oui ! Vous pouvez réserver une visite guidée gratuite de 20 minutes ou demander un essai gratuit de 14 jours.',
  },
  {
    question: 'Puis-je changer d’offre ou annuler à tout moment ?',
    answer: 'Oui — tous nos abonnements mensuels peuvent être ajustés ou mis en pause sans engagement.',
  },
  {
    question: 'Proposez-vous des tarifs entreprise sur mesure ?',
    answer: 'Oui, pour les grands clubs, agences et fédérations, contactez-nous pour des volumes API et accès personnalisés.',
  },
  {
    question: 'Mes vidéos importées restent-elles confidentielles ?',
    answer: 'À 100 %. Vos vidéos, notes et grilles restent strictement isolées dans votre espace privé.',
  },
];

export function JoinPage() {
  return (
    <div>
      <PageHero
        eyebrow="Tarifs"
        title="Plus de Signal. Moins de Bruit. Des Décisions Plus Rapides."
        description="Choisissez l’offre ProScout AI adaptée à votre volume de scouting et évoluez avec votre équipe."
      />

      <section className="py-16 md:py-20 bg-white">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <Eyebrow text="Inclus dans chaque espace" />
            <h2 className="mt-4 font-display text-4xl sm:text-5xl text-[#0a0a0a]">
              Pourquoi Choisir ProScout AI ?
            </h2>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 gap-3">
            {PLAN_BENEFITS.map((b) => (
              <div key={b} className="flex items-center gap-3 rounded-2xl bg-[#f4f4f5] px-5 py-4">
                <CheckCircle2 className="h-5 w-5 text-[#111111] shrink-0" />
                <span className="text-sm sm:text-base font-medium text-[#0a0a0a]">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#f4f4f5]">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="max-w-2xl">
            <Eyebrow text="Abonnements" />
            <h2 className="mt-4 font-display text-4xl sm:text-5xl text-[#0a0a0a]">
              Choisissez Votre Offre.
            </h2>
            <p className="mt-3 text-base text-[#52525b]">
              Tarification mensuelle simple. Modifiable ou résiliable à tout moment.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {MEMBERSHIP_PLANS.map((plan, idx) => (
              <Reveal key={plan.name} delay={idx * 0.08}>
                <div
                  className={`h-full rounded-3xl p-8 flex flex-col justify-between ${
                    plan.featured
                      ? 'bg-[#111111] text-white shadow-xl'
                      : 'bg-white text-[#0a0a0a] border border-[#0a0a0a]/10'
                  }`}
                >
                  <div>
                    <h3 className="font-display text-2xl">{plan.name}</h3>
                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span
                        className={`font-display text-5xl ${
                          plan.featured ? 'text-[#ff5c1a]' : 'text-[#111111]'
                        }`}
                      >
                        {plan.price}
                      </span>
                      <span className={plan.featured ? 'text-white/70' : 'text-[#52525b]'}>
                        {plan.period}
                      </span>
                    </div>
                    <p className={`mt-3 text-sm ${plan.featured ? 'text-white/80' : 'text-[#52525b]'}`}>
                      {plan.description}
                    </p>
                    <ul className="mt-6 space-y-3 pt-6 border-t border-current/15">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2
                            className={`h-4 w-4 shrink-0 mt-0.5 ${
                              plan.featured ? 'text-[#ff5c1a]' : 'text-[#111111]'
                            }`}
                          />
                          <span>{f}</span>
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

      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-[820px] px-5 md:px-8">
          <div className="text-center mb-10">
            <Eyebrow text="FAQ" />
            <h2 className="mt-3 font-display text-4xl text-[#0a0a0a]">
              Questions sur les Tarifs
            </h2>
            <p className="mt-2 text-sm text-[#52525b]">
              Tout ce qu’il faut savoir avant de démarrer avec ProScout AI.
            </p>
          </div>
          <FaqAccordion items={JOIN_FAQS} />
        </div>
      </section>
    </div>
  );
}

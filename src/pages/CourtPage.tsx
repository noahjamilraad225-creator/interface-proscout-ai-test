import React, { useState } from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import { DEMO_PACKAGES } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { Eyebrow, PillButton, Reveal } from '../components/UI';
import { FaqAccordion } from '../components/FaqAccordion';

const DEMO_FAQS = [
  {
    question: 'Combien de temps dure la mise en place ?',
    answer:
      'La plupart des équipes connectent leur premier flux vidéo ou jeu de données et génèrent leur premier rapport IA en moins de 15 minutes.',
  },
  {
    question: 'Puis-je tester ProScout AI avec mes propres vidéos ?',
    answer:
      'Oui ! Notre essai gratuit de 14 jours vous permet d’importer vos propres séquences, configurer vos grilles et tester les exports.',
  },
];

export function CourtPage() {
  const [selectedOption, setSelectedOption] = useState('Visite guidée');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <PageHero
        eyebrow="Démarrer"
        title="Découvrez ProScout AI en Action."
        description="Réservez une démonstration de 20 minutes, lancez un essai gratuit de 14 jours ou demandez un déploiement entreprise sur mesure."
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <Reveal className="max-w-2xl">
            <Eyebrow text="Choisissez votre formule" />
            <h2 className="mt-4 font-display text-4xl sm:text-5xl text-[#0a0a0a]">
              Trois Façons de Commencer.
            </h2>
            <p className="mt-3 text-base text-[#52525b]">
              Sélectionnez l’option adaptée à la taille et aux objectifs de votre équipe.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {DEMO_PACKAGES.map((pkg, idx) => (
              <Reveal key={pkg.name} delay={idx * 0.08}>
                <div className="h-full flex flex-col justify-between overflow-hidden rounded-3xl bg-[#f4f4f5] border border-[#0a0a0a]/10">
                  <div>
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={pkg.image}
                        alt={pkg.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                        {pkg.rate}
                      </div>
                      <h3 className="mt-1.5 font-display text-2xl text-[#0a0a0a]">
                        {pkg.name}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#52525b] leading-relaxed">
                        {pkg.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <PillButton
                      label="Sélectionner"
                      tag="Go"
                      variant={selectedOption === pkg.name ? 'primary' : 'dark'}
                      className="w-full"
                      onClick={() => {
                        setSelectedOption(pkg.name);
                        document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="booking-form" className="py-16 md:py-24 bg-[#f4f4f5]">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <Eyebrow text="Demande d'accès" />
            <h2 className="font-display text-4xl sm:text-5xl text-[#0a0a0a]">
              Réservez Votre Démo ou Essai
            </h2>
            <p className="text-base text-[#52525b] leading-relaxed">
              Envoyez vos coordonnées et notre équipe vous transmettra votre accès ou un créneau sous 24 heures ouvrées.
            </p>

            <div className="rounded-3xl bg-[#111111] text-white p-7 space-y-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#ff5c1a]">
                  <Clock className="h-4 w-4" /> Disponibilité
                </div>
                <p className="mt-2 text-sm text-white/85">Moteur IA : Traitement automatisé 24/7</p>
                <p className="text-sm text-white/85">Accompagnement : Lun–Ven 8h00–19h00</p>
              </div>
              <div className="pt-5 border-t border-white/15">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#ff5c1a]">
                  Formules disponibles
                </div>
                <ul className="mt-3 space-y-2 text-sm">
                  {DEMO_PACKAGES.map((c) => (
                    <li key={c.name} className="flex justify-between">
                      <span className="text-white/90">{c.name}</span>
                      <span className="font-semibold text-[#ff5c1a]">{c.rateShort}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-3xl bg-white p-8 sm:p-10 border border-[#0a0a0a]/10 text-center space-y-4">
                <CheckCircle2 className="h-12 w-12 text-[#111111] mx-auto" />
                <h3 className="font-display text-3xl text-[#0a0a0a]">
                  Demande enregistrée
                </h3>
                <p className="text-sm text-[#52525b] max-w-md mx-auto">
                  Merci ! Notre équipe prépare votre accès pour <strong>{selectedOption}</strong> et vous contactera très rapidement.
                </p>
                <div className="pt-2">
                  <PillButton
                    label="Envoyer une autre demande"
                    variant="dark"
                    onClick={() => setSubmitted(false)}
                  />
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl bg-white p-7 sm:p-9 border border-[#0a0a0a]/10 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#0a0a0a] mb-1.5">
                      Nom complet
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Alex Martin"
                      className="w-full rounded-xl border border-[#0a0a0a]/15 px-4 py-3 text-sm focus:border-[#111111] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#0a0a0a] mb-1.5">
                      Email professionnel
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="vous@organisation.com"
                      className="w-full rounded-xl border border-[#0a0a0a]/15 px-4 py-3 text-sm focus:border-[#111111] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#0a0a0a] mb-1.5">
                      Organisation / Club
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Votre club ou agence"
                      className="w-full rounded-xl border border-[#0a0a0a]/15 px-4 py-3 text-sm focus:border-[#111111] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#0a0a0a] mb-1.5">
                      Taille de l’équipe
                    </label>
                    <select className="w-full rounded-xl border border-[#0a0a0a]/15 px-4 py-3 text-sm focus:border-[#111111] focus:outline-none bg-white">
                      <option>1–2 scouts (Indépendant)</option>
                      <option>3–10 analystes</option>
                      <option>10+ utilisateurs</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0a0a0a] mb-1.5">
                    Formule souhaitée
                  </label>
                  <select
                    value={selectedOption}
                    onChange={(e) => setSelectedOption(e.target.value)}
                    className="w-full rounded-xl border border-[#0a0a0a]/15 px-4 py-3 text-sm focus:border-[#111111] focus:outline-none bg-white"
                  >
                    <option value="Visite guidée">Visite guidée (Gratuit · 20 min)</option>
                    <option value="Essai Équipe">Essai Équipe (14 jours gratuits)</option>
                    <option value="Déploiement Entreprise">Déploiement Entreprise (Sur mesure)</option>
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#0a0a0a] mb-2">
                    Besoins principaux
                  </span>
                  <div className="flex flex-wrap gap-4 text-sm text-[#0a0a0a]">
                    {['Marquage vidéo', 'Notation IA', 'Intégration API'].map((extra) => (
                      <label key={extra} className="inline-flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="accent-[#111111] h-4 w-4" />
                        <span>{extra}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0a0a0a] mb-1.5">
                    Précisions complémentaires
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Parlez-nous de vos besoins ou sources de données..."
                    className="w-full rounded-xl border border-[#0a0a0a]/15 px-4 py-3 text-sm focus:border-[#111111] focus:outline-none"
                  />
                </div>

                <PillButton
                  type="submit"
                  label="Envoyer la demande"
                  tag="Go"
                  variant="primary"
                  className="w-full py-3.5"
                />
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-[820px] px-5 md:px-8">
          <div className="text-center mb-10">
            <Eyebrow text="FAQ" />
            <h2 className="mt-3 font-display text-4xl text-[#0a0a0a]">
              Questions Fréquentes
            </h2>
            <p className="mt-2 text-sm text-[#52525b]">
              Réponses rapides avant votre démonstration. Écrivez à hello@proscout.ai à tout moment.
            </p>
          </div>
          <FaqAccordion items={DEMO_FAQS} />
        </div>
      </section>
    </div>
  );
}

import { useState } from 'react';
import { Globe, Mail, Clock, CheckCircle2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Eyebrow, PillButton } from '../components/UI';
import { FaqAccordion } from '../components/FaqAccordion';

const CONTACT_FAQS = [
  {
    question: 'Sous quel délai répondez-vous ?',
    answer: 'Notre équipe produit et support répond à tous les messages sous un jour ouvré.',
  },
  {
    question: 'Pouvons-nous réserver une démo personnalisée ?',
    answer: 'Oui ! Sélectionnez « Démo & Présentation » dans le formulaire ou passez par la page Demander une démo.',
  },
  {
    question: 'Proposez-vous une API et des intégrations sur mesure ?',
    answer: 'Oui, les offres Équipe et Entreprise incluent des webhooks et une API REST pour synchroniser vos rapports.',
  },
];

export function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div>
      <PageHero
        eyebrow="Contact"
        title="Parlons de Votre Projet."
        description="Des questions sur les fonctionnalités, les tarifs, l’API ou une démonstration en direct ? Notre équipe vous répond."
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <Eyebrow text="Coordonnées" />
            <h2 className="font-display text-4xl sm:text-5xl text-[#0a0a0a]">
              Contacter l’Équipe ProScout AI.
            </h2>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl bg-[#f4f4f5] p-5">
                <Globe className="h-5 w-5 text-[#111111] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                    Opérations
                  </div>
                  <div className="mt-1 text-sm text-[#0a0a0a]">
                    ProScout AI · International &amp; à distance
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl bg-[#f4f4f5] p-5">
                <Mail className="h-5 w-5 text-[#111111] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                    Email
                  </div>
                  <div className="mt-1 text-sm text-[#0a0a0a]">
                    Général : hello@proscout.ai
                    <br />
                    Support : support@proscout.ai
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl bg-[#f4f4f5] p-5">
                <Clock className="h-5 w-5 text-[#111111] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                    Horaires de support
                  </div>
                  <div className="mt-1 text-sm text-[#0a0a0a]">
                    Plateforme IA : 24/7 · Support en direct : Lun–Ven 8h00–19h00
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#f4f4f5] p-7 sm:p-10 border border-[#0a0a0a]/10">
              <h3 className="font-display text-3xl text-[#0a0a0a]">Envoyer un Message</h3>
              {sent ? (
                <div className="mt-6 rounded-2xl bg-white p-8 text-center space-y-3">
                  <CheckCircle2 className="h-10 w-10 text-[#111111] mx-auto" />
                  <h4 className="font-display text-2xl text-[#0a0a0a]">Message envoyé</h4>
                  <p className="text-sm text-[#52525b]">
                    Merci pour votre message ! Notre équipe vous répondra sous un jour ouvré.
                  </p>
                  <PillButton label="Envoyer un autre message" variant="dark" onClick={() => setSent(false)} />
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="mt-6 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      required
                      type="text"
                      placeholder="Nom"
                      className="w-full rounded-xl bg-white border border-[#0a0a0a]/15 px-4 py-3 text-sm focus:border-[#111111] focus:outline-none"
                    />
                    <input
                      required
                      type="email"
                      placeholder="Email professionnel"
                      className="w-full rounded-xl bg-white border border-[#0a0a0a]/15 px-4 py-3 text-sm focus:border-[#111111] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Organisation (optionnel)"
                      className="w-full rounded-xl bg-white border border-[#0a0a0a]/15 px-4 py-3 text-sm focus:border-[#111111] focus:outline-none"
                    />
                    <select className="w-full rounded-xl bg-white border border-[#0a0a0a]/15 px-4 py-3 text-sm focus:border-[#111111] focus:outline-none">
                      <option>Démo &amp; Présentation</option>
                      <option>Tarifs &amp; Offres</option>
                      <option>API &amp; Intégrations</option>
                      <option>Partenariats</option>
                      <option>Question générale</option>
                    </select>
                  </div>
                  <textarea
                    required
                    rows={4}
                    placeholder="Votre message"
                    className="w-full rounded-xl bg-white border border-[#0a0a0a]/15 px-4 py-3 text-sm focus:border-[#111111] focus:outline-none"
                  />
                  <PillButton
                    type="submit"
                    label="Envoyer le message"
                    tag="Envoyer"
                    variant="dark"
                    className="w-full py-3.5"
                  />
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f4f4f5]">
        <div className="mx-auto max-w-[820px] px-5 md:px-8">
          <div className="text-center mb-10">
            <Eyebrow text="FAQ" />
            <h2 className="mt-3 font-display text-4xl text-[#0a0a0a]">
              Questions Générales
            </h2>
            <p className="mt-2 text-sm text-[#52525b]">
              Vous ne trouvez pas votre réponse ? Écrivez-nous via le formulaire ci-dessus.
            </p>
          </div>
          <FaqAccordion items={CONTACT_FAQS} />
        </div>
      </section>
    </div>
  );
}

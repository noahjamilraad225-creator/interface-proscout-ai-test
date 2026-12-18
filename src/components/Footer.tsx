import { Link } from 'react-router-dom';
import { Logo, PillButton, TornEdge } from './UI';

export function Footer() {
  return (
    <footer className="bg-[#050505] text-white relative">
      <div className="bg-[#111111]">
        <TornEdge fill="#050505" />
      </div>

      <div className="mx-auto max-w-[1240px] px-5 pt-14 pb-10 md:px-8 md:pt-20">
        {/* Top CTA Banner */}
        <div className="flex flex-col gap-6 pb-14 border-b border-white/15 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[0.95] text-white">
              Détectez Plus Vite. Décidez Mieux.
            </h2>
            <p className="mt-4 text-base text-white/75 leading-relaxed">
              Lancez votre espace de travail, générez vos premières évaluations par IA ou planifiez une démonstration en direct avec l'équipe ProScout AI.
            </p>
          </div>
          <div>
            <PillButton to="/court" label="Demander une démo" tag="IA" variant="primary" />
          </div>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 border-b border-white/15">
          <div>
            <Logo />
            <p className="mt-4 text-sm text-white/70 leading-relaxed max-w-xs">
              Intelligence de détection par IA, analyse vidéo &amp; data automatisée et suivi de talents en temps réel pour les équipes modernes.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-xs font-bold text-white/80 hover:border-[#ff5c1a] hover:text-[#ff5c1a] transition-colors"
              >
                IG
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-xs font-bold text-white/80 hover:border-[#ff5c1a] hover:text-[#ff5c1a] transition-colors"
              >
                IN
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-xs font-bold text-white/80 hover:border-[#ff5c1a] hover:text-[#ff5c1a] transition-colors"
              >
                X
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-xs font-bold text-white/80 hover:border-[#ff5c1a] hover:text-[#ff5c1a] transition-colors"
              >
                YT
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#ff5c1a] mb-4">
              Plateforme
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li><Link to="/services" className="hover:text-[#ff5c1a] transition-colors">Fonctionnalités</Link></li>
              <li><Link to="/court" className="hover:text-[#ff5c1a] transition-colors">Demander une démo</Link></li>
              <li><Link to="/events" className="hover:text-[#ff5c1a] transition-colors">Événements</Link></li>
              <li><Link to="/community" className="hover:text-[#ff5c1a] transition-colors">Réseau de scouts</Link></li>
              <li><Link to="/join" className="hover:text-[#ff5c1a] transition-colors">Tarifs</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#ff5c1a] mb-4">
              Entreprise
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li><Link to="/about" className="hover:text-[#ff5c1a] transition-colors">À propos</Link></li>
              <li><Link to="/coach" className="hover:text-[#ff5c1a] transition-colors">Direction &amp; Équipe</Link></li>
              <li><Link to="/blog" className="hover:text-[#ff5c1a] transition-colors">Blog &amp; Guides</Link></li>
              <li><Link to="/contact" className="hover:text-[#ff5c1a] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#ff5c1a] mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>Opérations internationales &amp; à distance</li>
              <li>
                <a href="mailto:hello@proscout.ai" className="hover:text-[#ff5c1a] transition-colors">
                  hello@proscout.ai
                </a>
              </li>
              <li>
                <a href="mailto:support@proscout.ai" className="hover:text-[#ff5c1a] transition-colors">
                  support@proscout.ai
                </a>
              </li>
              <li className="text-white/60">Analyse IA 24/7 · Support en direct Lun–Ven</li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal */}
        <div className="pt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-white/60">
          <p>© 2026 ProScout AI. Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Politique de confidentialité
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Conditions d'utilisation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

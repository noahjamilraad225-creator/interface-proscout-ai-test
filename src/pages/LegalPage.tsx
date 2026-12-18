import { PageHero } from '../components/PageHero';

export function PrivacyPolicyPage() {
  return (
    <div>
      <PageHero
        eyebrow="Dernière mise à jour : 31 octobre 2026"
        title="Politique de Confidentialité"
        description="Comment ProScout AI collecte, utilise et protège vos données."
      />
      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-[780px] px-5 md:px-8 space-y-8 text-[#52525b] leading-relaxed">
          <p>
            ProScout AI (« nous », « notre ») respecte votre vie privée. Cette politique explique comment nous collectons, utilisons et protégeons vos informations lorsque vous visitez notre site, demandez une démo, utilisez notre plateforme ou contactez notre équipe.
          </p>
          {[
            {
              h: 'Données collectées',
              b: 'Nous pouvons collecter vos coordonnées (nom, email professionnel, organisation), les informations liées à votre abonnement ainsi que les vidéos, jeux de données ou notes que vous importez dans votre espace privé.',
            },
            {
              h: 'Utilisation des données',
              b: 'Nous utilisons ces informations pour faire fonctionner ProScout AI, générer vos rapports de scouting automatisés, répondre à vos demandes de support et améliorer la fiabilité du service.',
            },
            {
              h: 'Isolation & Sécurité',
              b: 'Vos flux vidéo, grilles d’évaluation et listes de suivi restent strictement isolés dans votre espace de travail. Nous ne vendons aucune donnée personnelle ou de scouting.',
            },
            {
              h: 'Paiements',
              b: 'Les paiements sont gérés par un prestataire tiers sécurisé. ProScout AI ne stocke pas vos coordonnées bancaires complètes sur ce site.',
            },
            {
              h: 'Vos droits et contact',
              b: 'Vous pouvez nous contacter à tout moment pour demander l’accès, la rectification ou la suppression de vos données personnelles à l’adresse privacy@proscout.ai.',
            },
          ].map((s) => (
            <div key={s.h} className="space-y-2">
              <h2 className="font-display text-2xl text-[#0a0a0a]">{s.h}</h2>
              <p>{s.b}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function TermsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Dernière mise à jour : 31 octobre 2026"
        title="Conditions d'Utilisation"
        description="Conditions applicables à la plateforme ProScout AI, aux essais et aux abonnements."
      />
      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-[780px] px-5 md:px-8 space-y-8 text-[#52525b] leading-relaxed">
          <p>
            Ces conditions régissent votre utilisation du site ProScout AI, des essais gratuits, des abonnements et des services API. En accédant à notre plateforme, vous acceptez ces conditions.
          </p>
          {[
            {
              h: 'Abonnements & Essais',
              b: 'Les fonctionnalités, limites d’utilisation et tarifs sont présentés sur la page Tarifs. Vous pouvez modifier ou résilier votre abonnement avant la prochaine échéance de facturation.',
            },
            {
              h: 'Utilisation conforme',
              b: 'Vous êtes responsable de disposer des droits nécessaires pour importer des flux vidéo ou données dans votre espace et de la confidentialité de vos identifiants.',
            },
            {
              h: 'Propriété intellectuelle',
              b: 'Vous conservez l’entière propriété de vos vidéos, notes et grilles personnalisées. ProScout AI conserve l’ensemble des droits sur la plateforme, les modèles IA et l’interface.',
            },
            {
              h: 'Contact',
              b: 'Toute question concernant ces conditions peut être adressée à hello@proscout.ai.',
            },
          ].map((s) => (
            <div key={s.h} className="space-y-2">
              <h2 className="font-display text-2xl text-[#0a0a0a]">{s.h}</h2>
              <p>{s.b}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

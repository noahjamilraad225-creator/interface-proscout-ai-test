import { Link, useParams } from 'react-router-dom';
import { Calendar, MapPin, Tag, ArrowUpRight, ArrowLeft } from 'lucide-react';
import { EVENTS } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { Eyebrow, PillButton, Reveal } from '../components/UI';

export function EventsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Événements &amp; Webinaires"
        title="Démos en Direct, Ateliers &amp; Showcases."
        description="Participez aux présentations produit, ateliers analytiques et conférences avec l’équipe ProScout AI."
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EVENTS.map((ev, idx) => (
              <Reveal key={ev.slug} delay={idx * 0.06}>
                <Link
                  to={`/events/${ev.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl bg-[#f4f4f5] border border-[#0a0a0a]/10 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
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
                      <h3 className="mt-2 font-display text-2xl text-[#0a0a0a]">
                        {ev.title}
                      </h3>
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
      </section>
    </div>
  );
}

export function EventDetailPage() {
  const { slug } = useParams();
  const event = EVENTS.find((e) => e.slug === slug) || EVENTS[0];
  const moreEvents = EVENTS.filter((e) => e.slug !== event.slug).slice(0, 3);

  return (
    <div>
      <PageHero
        eyebrow={event.category}
        title={event.title}
        description={event.summary}
      >
        <div className="flex flex-wrap gap-3">
          <PillButton to="/contact" label="Réserver sa place" tag="Rejoindre" variant="primary" />
          <PillButton to="/events" label="Tous les événements" tag="Retour" variant="light" />
        </div>
      </PageHero>

      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="overflow-hidden rounded-3xl aspect-[16/10] shadow-md">
              <img src={event.image} alt={event.title} className="h-full w-full object-cover" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-[#0a0a0a]">
              {event.sectionHeading}
            </h2>
            <p className="text-base text-[#52525b] leading-relaxed">{event.description}</p>
            <h3 className="font-display text-2xl text-[#0a0a0a] pt-2">
              {event.subHeading}
            </h3>
            <p className="text-base text-[#52525b] leading-relaxed">{event.details}</p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#111111] text-white p-8 space-y-5 sticky top-24">
              <Eyebrow text="Infos pratiques" onDark />
              <div className="space-y-4 pt-2 text-sm">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-[#ff5c1a] shrink-0" />
                  <span>{event.fullDate}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Tag className="h-5 w-5 text-[#ff5c1a] shrink-0" />
                  <span>{event.price}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-[#ff5c1a] shrink-0" />
                  <span>{event.location}</span>
                </div>
              </div>
              <div className="pt-4">
                <PillButton
                  to="/contact"
                  label="Réserver sa place"
                  tag="Go"
                  variant="primary"
                  className="w-full"
                />
              </div>
              <Link
                to="/events"
                className="inline-flex items-center gap-2 text-xs text-white/75 hover:text-[#ff5c1a]"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Retour aux événements
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f4f4f5]">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <Eyebrow text="À découvrir aussi" />
          <h2 className="mt-3 font-display text-3xl sm:text-4xl text-[#0a0a0a]">
            Autres Sessions à Venir
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {moreEvents.map((ev) => (
              <Link
                key={ev.slug}
                to={`/events/${ev.slug}`}
                className="group rounded-3xl bg-white border border-[#0a0a0a]/10 p-6 hover:-translate-y-1 transition-all"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-[#111111]">
                  {ev.category} · {ev.date}
                </div>
                <h4 className="mt-2 font-display text-2xl text-[#0a0a0a]">{ev.title}</h4>
                <p className="mt-2 text-sm text-[#52525b]">{ev.summary}</p>
                <div className="mt-4 text-sm font-semibold text-[#111111]">{ev.price}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

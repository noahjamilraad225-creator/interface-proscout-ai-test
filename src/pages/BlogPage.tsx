import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BLOG_POSTS } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { Eyebrow, PillButton, Reveal } from '../components/UI';

export function BlogPage() {
  return (
    <div>
      <PageHero
        eyebrow="Le Playbook"
        title="Le Playbook ProScout AI."
        description="Méthodes de scouting, nouveautés produit et retours d’expérience pour évaluer les talents plus vite."
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="max-w-2xl mb-12">
            <Eyebrow text="Derniers articles" />
            <h2 className="mt-3 font-display text-4xl sm:text-5xl text-[#0a0a0a]">
              Analyses &amp; Actualités.
            </h2>
            <p className="mt-3 text-base text-[#52525b]">
              Guides Scouting, Nouveautés Produit, Méthodes et Études de cas rédigés par l’équipe ProScout AI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 0.06}>
                <Link
                  to={`/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl bg-[#f4f4f5] border border-[#0a0a0a]/10 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#111111]">
                      <span>{post.category}</span>
                      <span className="text-[#52525b]">{post.date}</span>
                    </div>
                    <h4 className="mt-2.5 font-display text-2xl leading-tight text-[#0a0a0a] group-hover:text-[#111111] transition-colors">
                      {post.title}
                    </h4>
                    <p className="mt-2.5 text-sm text-[#52525b] leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f4f4f5] text-center">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="font-display text-4xl text-[#0a0a0a]">
            Une Étude de Cas ou une Question ?
          </h2>
          <p className="mt-3 text-base text-[#52525b]">
            Contactez l’équipe ProScout AI. Nous mettons régulièrement en avant des retours d’expérience terrain.
          </p>
          <div className="mt-7 flex justify-center">
            <PillButton to="/contact" label="Nous contacter" tag="Go" variant="dark" />
          </div>
        </div>
      </section>
    </div>
  );
}

export function BlogDetailPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0];

  return (
    <div>
      <PageHero
        eyebrow={`${post.category} · ${post.date}`}
        title={post.title}
        description={post.excerpt}
      />

      <article className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-[780px] px-5 md:px-8 space-y-8">
          <div className="overflow-hidden rounded-3xl aspect-[16/10] shadow-md">
            <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
          </div>

          <p className="text-lg text-[#0a0a0a] font-medium leading-relaxed">{post.intro}</p>

          <div className="space-y-6">
            {post.sections.map((sec) => (
              <div key={sec.heading} className="space-y-2">
                <h2 className="font-display text-2xl sm:text-3xl text-[#0a0a0a]">
                  {sec.heading}
                </h2>
                <p className="text-base text-[#52525b] leading-relaxed">{sec.body}</p>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-[#0a0a0a]/10">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" /> Retour au Playbook
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}

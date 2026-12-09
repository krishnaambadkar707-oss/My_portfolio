import { ArrowUpRight } from 'lucide-react'
import { experiments, featuredProjects } from '../data/projects'
import { DeployedBadge } from './ProjectCard'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

export default function FeaturedProjects() {
  return (
    <section id="work" className="py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          label="03 — Selected Work"
          title="Four projects, built end to end."
          intro="Twelve projects in total, six of them deployed. These four show the range: retrieval, computer vision, conversational AI and decision support."
        />

        <div className="space-y-6 md:space-y-8">
          {featuredProjects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>

        <div className="mt-32 md:mt-44">
          <Reveal>
            <h3 className="font-display text-4xl font-light md:text-6xl">More Experiments</h3>
          </Reveal>

          <ul className="mt-14 border-x border-t border-line bg-ink/70 backdrop-blur-md">
            {experiments.map((p, i) => {
              const inner = (
                <>
                  <div className="flex items-center justify-between md:col-span-1 md:block">
                    <span className="font-display text-2xl text-mute transition-colors duration-500 group-hover:text-cyan">{p.number}</span>
                    <ArrowUpRight size={20} aria-hidden className="text-mute transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan md:hidden" />
                  </div>
                  <div className="md:col-span-3">
                    <h4 className="font-display text-2xl font-light transition-transform duration-500 group-hover:translate-x-2 md:text-3xl">{p.title}</h4>
                    {p.subtitle && <p className="mt-1 text-sm text-mute transition-transform duration-500 group-hover:translate-x-2">{p.subtitle}</p>}
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <p className="label">{p.category}</p>
                      {p.deployed && <DeployedBadge />}
                    </div>
                  </div>
                  <div className={p.image ? 'md:col-span-4' : 'md:col-span-7'}>
                    <p className="leading-relaxed text-mute transition-colors duration-500 group-hover:text-paper/90">{p.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-paper/85">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {p.image && (
                    <div className="md:col-span-3">
                      <div className="overflow-hidden rounded-lg border border-line bg-[#130a2e] transition-all duration-500 group-hover:border-amethyst/60 group-hover:shadow-[0_0_25px_rgba(138,63,252,0.18)]">
                        <img
                          src={p.image}
                          alt={`${p.title} screenshot`}
                          loading="lazy"
                          className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    </div>
                  )}
                  <div className="hidden items-start justify-end md:col-span-1 md:flex">
                    <ArrowUpRight size={22} aria-hidden className="text-mute transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan" />
                  </div>
                </>
              )
              const cls = 'group relative grid gap-5 border-b border-line px-5 py-9 transition-colors duration-500 hover:bg-amethyst/[0.06] md:grid-cols-12 md:gap-8 md:px-7'
              return (
                <li key={p.id} className="list-none">
                  <Reveal delay={(i % 4) * 0.05}>
                    {p.github ? (
                      <a href={p.github} target="_blank" rel="noreferrer" className={cls}>
                        {inner}
                      </a>
                    ) : (
                      <div className={cls}>{inner}</div>
                    )}
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

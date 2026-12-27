import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/projects'
import ProjectVisual from './ProjectVisual'

export function DeployedBadge({ label = 'Deployed' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-cyan/5 px-3 py-1 text-xs text-cyan shadow-[0_0_12px_rgba(0,245,255,0.15)]">
      <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_6px_#00f5ff]" />
      {label}
    </span>
  )
}

export function ProjectLinks({ project }: { project: Project }) {
  const base = 'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs md:text-sm transition-all duration-300'
  return (
    <div className="flex flex-wrap gap-3">
      {project.github ? (
        <a href={project.github} target="_blank" rel="noreferrer" className={`${base} border-line hover:border-amethyst hover:text-paper`}>
          GitHub <ArrowUpRight size={14} />
        </a>
      ) : (
        <span aria-disabled="true" title="Repository link not added yet" className={`${base} cursor-not-allowed border-dashed border-line text-mute`}>
          GitHub link soon
        </span>
      )}
      {project.deployed &&
        (project.demo ? (
          <a href={project.demo} target="_blank" rel="noreferrer" className={`${base} border-transparent bg-gradient-to-r from-amethyst to-cyan text-white shadow-[0_0_18px_rgba(138,63,252,0.35)] hover:shadow-[0_0_25px_rgba(0,245,255,0.5)]`}>
            Live Demo <ArrowUpRight size={14} />
          </a>
        ) : (
          <span aria-disabled="true" title="Live demo link not added yet" className={`${base} cursor-not-allowed border-dashed border-cyan/40 text-cyan/70`}>
            Live demo link soon
          </span>
        ))}
    </div>
  )
}

interface ProjectCardProps {
  project: Project
  index: number
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const flip = index % 2 === 1
  const isHero = project.id === 'nagpur-traffic-ai'

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.005 }}
      className="group relative overflow-hidden border border-line bg-ink/80 backdrop-blur-md transition-all duration-500 hover:border-amethyst/60 hover:shadow-[0_0_35px_rgba(138,63,252,0.12)]"
    >
      <span aria-hidden className="absolute inset-x-0 top-0 z-10 h-px origin-left scale-x-0 bg-gradient-to-r from-amethyst via-cyan to-amethyst transition-transform duration-700 ease-out group-hover:scale-x-100" />

      <div className="grid lg:grid-cols-12">
        <div className={`relative overflow-hidden bg-[#130a2e] ${flip ? 'lg:order-2 lg:col-span-6' : 'lg:col-span-6'} ${project.image ? '' : isHero ? 'min-h-[260px]' : 'min-h-[240px]'}`}>
          <span aria-hidden className="outline-text absolute left-5 top-3 z-0 font-display text-[5.5rem] font-light leading-none md:text-[7.5rem]">
            {project.number}
          </span>
          {project.image ? (
            <div className="relative z-10 flex h-full w-full flex-col justify-center gap-5 p-5 pt-16 md:p-7 md:pt-20">
              <div className="w-full overflow-hidden rounded-lg border border-line bg-ink shadow-[0_12px_40px_rgba(0,0,0,0.55)] transition-transform duration-700 ease-out group-hover:-translate-y-1 group-hover:scale-[1.02]">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  loading="lazy"
                  className="block h-auto w-full"
                />
              </div>

              {project.architecture && (
                <div className="rounded-lg border border-line bg-ink/80 p-4 backdrop-blur-sm">
                  <p className="label mb-3">Workflow Architecture</p>
                  <ol className="space-y-2.5 border-l border-amethyst/50 pl-3.5">
                    {project.architecture.map((step) => (
                      <li key={step.stage} className="relative">
                        <span
                          aria-hidden
                          className="absolute -left-[18px] top-1.5 h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_6px_#00f5ff]"
                        />
                        <p className="text-xs font-medium text-paper">{step.stage}</p>
                        <p className="text-[11px] leading-snug text-mute">{step.detail}</p>
                        {step.items && (
                          <ul className="mt-1.5 flex flex-wrap gap-1">
                            {step.items.map((item) => (
                              <li
                                key={item}
                                className="rounded-full border border-amethyst/35 bg-amethyst/10 px-2 py-0.5 text-[10px] text-paper/90"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ol>
                  {project.architectureNote && (
                    <p className="mt-2.5 text-[10px] leading-snug text-mute/80">{project.architectureNote}</p>
                  )}
                </div>
              )}
            </div>
          ) : (
            <>
              <div className="absolute inset-0 p-5 pt-16 transition-transform duration-700 ease-out group-hover:-translate-y-1 group-hover:translate-x-2 group-hover:scale-[1.04] md:p-7 md:pt-20">
                {project.visual && <ProjectVisual kind={project.visual} />}
              </div>
              <span className="absolute bottom-3 right-4 text-xs text-mute">Illustration, screenshots to follow</span>
            </>
          )}
        </div>

        <div className="flex flex-col justify-between gap-6 p-5 md:p-7 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="label">{project.category}</p>
              {project.deployed && <DeployedBadge />}
              {!project.deployed && project.status && <DeployedBadge label={project.status} />}
            </div>

            <h3 className="mt-3 font-display text-2xl font-light leading-[1.12] transition-transform duration-500 group-hover:translate-x-1.5 md:text-3xl">
              {project.title}
            </h3>
            {project.subtitle && <p className="mt-1.5 text-sm text-mute">{project.subtitle}</p>}

            <p className="mt-4 text-sm leading-relaxed text-paper/85 md:text-[15px]">{project.description}</p>

            {project.hackathon && (
              <p className="mt-4 border-l-2 border-amethyst pl-3.5 text-xs leading-relaxed md:text-sm">
                {project.hackathon.name}, {project.hackathon.year}
                <br />
                <span className="text-mute">Role: {project.hackathon.role}</span>
              </p>
            )}

            {project.status && (
              <p className="mt-4 border-l-2 border-amethyst pl-3.5 text-xs leading-relaxed text-mute md:text-sm">
                Status: <span className="text-paper/90">Published and operational</span>, with ongoing improvements and planned feature expansion.
              </p>
            )}

            <ul className="mt-4 grid gap-x-5 gap-y-1.5 text-xs text-mute sm:grid-cols-2 md:text-sm">
              {project.features.slice(0, project.architecture ? project.features.length : isHero ? 6 : 6).map((f) => (
                <li key={f} className="flex gap-2">
                  <span className="mt-2 h-px w-3 shrink-0 bg-cyan shadow-[0_0_4px_#00f5ff]" />
                  {f}
                </li>
              ))}
            </ul>

            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technology">
              {project.tech.map((t) => (
                <li key={t} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-paper/85">
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-end justify-between gap-4">
            <ProjectLinks project={project} />
            <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line transition-all duration-500 group-hover:border-cyan group-hover:bg-cyan group-hover:text-ink group-hover:shadow-[0_0_20px_rgba(0,245,255,0.35)]">
              <ArrowUpRight size={17} className="transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" />
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

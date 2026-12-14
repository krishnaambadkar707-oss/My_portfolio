import { certifications, internships } from '../data/experience'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line py-28 md:py-40">
      <div className="container-x">
        <SectionHeader label="Experience & Credentials" title="Internship & certifications." />

        <div>
          <Reveal>
            <p className="label mb-6">Internship Experience</p>
          </Reveal>

          <div className="space-y-6">
            {internships.map((item) => (
              <Reveal key={`${item.company}-${item.period}`}>
                <article className="group relative overflow-hidden border border-line bg-ink/80 p-6 backdrop-blur-md transition-all duration-500 hover:border-amethyst/60 hover:shadow-[0_0_35px_rgba(138,63,252,0.12)] md:p-8">
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-amethyst via-cyan to-amethyst transition-transform duration-700 ease-out group-hover:scale-x-100"
                  />

                  <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 md:flex-row md:items-center">
                    <div>
                      <h3 className="font-display text-2xl font-light md:text-3xl">{item.role}</h3>
                      <p className="mt-1 text-base text-cyan">{item.company}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 md:justify-end">
                      <span className="rounded-full border border-cyan/40 bg-cyan/5 px-3 py-1 text-xs text-cyan shadow-[0_0_12px_rgba(0,245,255,0.12)]">
                        {item.type}
                      </span>
                      <span className="text-sm text-mute">{item.period}</span>
                    </div>
                  </div>

                  <ul className="mt-6 grid gap-x-8 gap-y-3 text-sm leading-relaxed text-paper/90 md:grid-cols-2">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex gap-3">
                        <span className="mt-2.5 h-px w-3 shrink-0 bg-cyan shadow-[0_0_4px_#00f5ff]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <Reveal>
            <p className="label mb-6">Certifications &amp; Achievements</p>
          </Reveal>

          <div className="grid gap-px border border-line bg-line md:grid-cols-3">
            {certifications.map((cert, i) => (
              <Reveal key={cert.title} delay={i * 0.06} className="bg-ink/80 backdrop-blur-md">
                <article className="group relative flex h-full flex-col justify-between overflow-hidden p-6 md:p-8">
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-0 bg-gradient-to-t from-amethyst/15 via-cyan/5 to-transparent transition-all duration-500 group-hover:h-full"
                  />
                  <span
                    aria-hidden
                    className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-amethyst to-cyan transition-all duration-500 group-hover:w-full"
                  />

                  <div className="relative">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-medium uppercase tracking-widest2 text-cyan">{cert.date}</span>
                      {cert.score && (
                        <span className="rounded-full border border-cyan/40 bg-cyan/5 px-2.5 py-0.5 text-xs text-cyan shadow-[0_0_10px_rgba(0,245,255,0.12)]">
                          {cert.score}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-light leading-snug transition-transform duration-500 group-hover:translate-x-1">
                      {cert.title}
                    </h3>
                  </div>

                  <p className="relative mt-6 text-sm leading-relaxed text-mute">{cert.issuer}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}


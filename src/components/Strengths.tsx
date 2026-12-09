import { strengths } from '../data/skills'
import Reveal from './Reveal'

export default function Strengths() {
  return (
    <section id="strengths" className="border-t border-line bg-ink/40 py-24 backdrop-blur-[2px] md:py-32">
      <div className="container-x drop-shadow-[0_2px_10px_rgba(11,6,28,0.9)]">
        <Reveal>
          <p className="label mb-10">Core strengths</p>
        </Reveal>
        <ul className="flex flex-wrap gap-x-10 gap-y-4">
          {strengths.map((s, i) => (
            <li key={s}>
              <Reveal delay={i * 0.05}>
                <span className="cursor-default font-display text-3xl font-light text-paper/85 transition-all duration-300 hover:text-cyan hover:drop-shadow-[0_0_20px_rgba(0,245,255,0.35)] md:text-5xl">
                  {s}
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

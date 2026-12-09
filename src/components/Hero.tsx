import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

const headline = ['Building intelligent', 'systems for', 'real-world problems.']

const meta = [
  { value: 'Amravati, India', hint: 'Based in' },
  { value: 'AI & Data Science', hint: 'B.Tech' },
  { value: '12 Projects', hint: 'Built' },
  { value: '6 Deployed Applications', hint: 'Live' },
]

export default function Hero() {
  const { scrollY } = useScroll()
  const ringY = useTransform(scrollY, [0, 900], [0, 140])

  return (
    <section id="home" className="relative flex min-h-screen flex-col justify-end overflow-hidden pb-10 pt-32">
      {/* Backdrop: fine concentric rings and dual Royal Amethyst & Electric Cyan glow */}
      <motion.div style={{ y: ringY }} aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute right-[-15%] top-[4%] h-[65vw] max-h-[850px] w-[65vw] max-w-[850px] rounded-full bg-amethyst/25 blur-[130px]" />
        <div className="absolute right-[10%] top-[16%] h-[40vw] max-h-[550px] w-[40vw] max-w-[550px] rounded-full bg-cyan/15 blur-[110px]" />
        <svg viewBox="0 0 800 800" className="absolute right-[-12%] top-[2%] h-[64vw] max-h-[820px] w-[64vw] max-w-[820px] text-paper">
          {[380, 300, 220, 140, 60].map((r) => (
            <circle key={r} cx="400" cy="400" r={r} fill="none" stroke="currentColor" strokeOpacity="0.08" />
          ))}
          <line x1="20" y1="400" x2="780" y2="400" stroke="currentColor" strokeOpacity="0.08" />
          <line x1="400" y1="20" x2="400" y2="780" stroke="currentColor" strokeOpacity="0.08" />
          <circle cx="400" cy="20" r="4.5" fill="#00f5ff" />
          <circle cx="620" cy="400" r="4" fill="#8a3ffc" />
          <circle cx="180" cy="400" r="3.5" fill="#00f5ff" fillOpacity="0.85" />
        </svg>
      </motion.div>

      <div className="container-x relative drop-shadow-[0_2px_14px_rgba(11,6,28,0.9)]">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="label mb-8"
        >
          AI / GenAI / ML Engineering
        </motion.p>

        <h1 className="font-display text-[clamp(2.8rem,8vw,8rem)] font-light leading-[0.98] tracking-[-0.03em]">
          {headline.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className="block"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.15, delay: 0.3 + i * 0.13, ease: [0.22, 1, 0.36, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 max-w-3xl"
        >
          <p className="text-xl leading-snug md:text-2xl font-light text-paper">
            AI &amp; Data Science engineer building practical AI, GenAI, ML and full-stack applications.
          </p>
          <p className="mt-5 max-w-2xl leading-relaxed text-mute">
            B.Tech student focused on Artificial Intelligence, Generative AI, Machine Learning, data analytics,
            backend APIs, and intelligent user experiences.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amethyst via-[#7245f7] to-cyan px-7 py-4 text-sm font-semibold text-white shadow-[0_0_25px_rgba(138,63,252,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_35px_rgba(0,245,255,0.6)]"
            >
              Explore Projects
              <ArrowDown size={16} className="transition-transform duration-300 group-hover:translate-y-1" />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-amethyst/40 bg-amethyst/10 px-7 py-4 text-sm text-paper transition-all duration-300 hover:border-cyan hover:bg-cyan/10 hover:text-cyan hover:shadow-[0_0_20px_rgba(0,245,255,0.3)]"
            >
              Let&apos;s Connect
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mt-16 grid grid-cols-2 border-t border-line bg-ink/50 px-4 backdrop-blur-sm md:grid-cols-4 md:px-6"
        >
          {meta.map((m) => (
            <div key={m.value} className="py-5 md:border-l md:border-line md:pl-5 md:first:border-l-0 md:first:pl-0">
              <dt className="text-xs text-mute">{m.hint}</dt>
              <dd className="mt-1 text-sm md:text-base">{m.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      <div aria-hidden className="absolute bottom-10 right-6 hidden flex-col items-center gap-3 md:right-12 md:flex">
        <span className="text-xs text-mute [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative block h-12 w-px bg-line">
          <span className="scroll-dot absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-cyan shadow-[0_0_8px_#00f5ff]" />
        </span>
      </div>
    </section>
  )
}

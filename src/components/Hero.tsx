import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'

const highlights = [
  { value: '4+', label: 'years building software' },
  { value: '02', label: 'live event platforms' },
  { value: '03', label: 'African countries supported' },
]

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-50" />
      <div className="relative mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-7xl flex-col justify-center px-5 pb-12 pt-20 md:px-8 lg:pb-16">
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <p className="mb-7 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Backend engineering · Cloud platforms · AI/ML
            </p>
            <h1 className="font-display text-[clamp(3.75rem,8vw,7.5rem)] font-medium leading-[0.94] tracking-[-0.07em]">
              Building<br />
              systems that<br />
              <span className="text-primary">scale.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
              I’m Oluwaseyi Ogunjinmi — a software engineer focused on backend systems, cloud infrastructure, and intelligent products. I turn complex requirements into reliable services and practical technology.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#projects" className="inline-flex items-center gap-3 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5">
                Explore selected work <ArrowDownRight size={16} aria-hidden="true" />
              </a>
              <a href="mailto:eniolaoluwaseyi95@gmail.com" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm text-foreground transition-colors hover:border-primary/60 hover:text-primary">
                Get in touch <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.aside
            className="rounded-2xl border border-border bg-card/80 p-5 backdrop-blur-sm md:p-6 lg:col-span-4"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: 'easeOut' }}
            aria-label="Engineering capabilities"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Engineering focus</span>
              <span className="font-mono text-xs text-primary">01 / 03</span>
            </div>
            <div className="space-y-5 py-5">
              {[
                ['01', 'Backend & distributed systems', 'Go, Python, APIs, microservices, event-driven design'],
                ['02', 'Cloud & platform engineering', 'AWS, containers, infrastructure automation, CI/CD'],
                ['03', 'Applied AI & security', 'ML prototypes, data pipelines, network detection'],
              ].map(([number, title, detail]) => (
                <div key={number} className="flex gap-4">
                  <span className="pt-0.5 font-mono text-xs text-primary">{number}</span>
                  <div>
                    <p className="text-sm font-medium text-foreground">{title}</p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              M.Sc. Network Management & Cloud Computing
            </div>
          </motion.aside>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-0 border-y border-border sm:grid-cols-3">
          {highlights.map((item, index) => (
            <div key={item.label} className={`flex items-baseline gap-3 py-4 ${index > 0 ? 'border-t border-border sm:border-l sm:border-t-0 sm:pl-6' : ''}`}>
              <span className="font-display text-3xl tracking-tight text-primary">{item.value}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

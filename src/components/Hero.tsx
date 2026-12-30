import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, CheckCircle2 } from 'lucide-react'

const focusAreas = [
  { number: '01', title: 'Backend engineering', detail: 'Go · Python · APIs · Distributed systems' },
  { number: '02', title: 'Cloud & platform engineering', detail: 'AWS · Docker · Kubernetes · CI/CD' },
  { number: '03', title: 'Applied AI & security', detail: 'ML systems · Data pipelines · Network security' },
]

const highlights = [
  { value: '10TB+', label: 'data processed at Custodian' },
  { value: '40%', label: 'processing performance improvement' },
  { value: '40h', label: 'monthly time saved through AWS migration' },
]

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-20 md:px-8 md:pb-20 md:pt-28">
        <motion.div
          className="mb-10 flex items-center gap-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="h-px w-8 bg-primary" />
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Software engineer · Backend & cloud systems</p>
        </motion.div>

        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <h1 className="font-display text-[clamp(4.5rem,10vw,9.5rem)] font-medium leading-[0.82] tracking-[-0.055em]">
              Engineering<br />
              <span className="italic text-primary">what’s next.</span>
            </h1>
            <p className="mt-9 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg md:leading-9">
              I’m Oluwaseyi Ogunjinmi, a software engineer focused on backend development and cloud infrastructure. I build Go and Python services, APIs, and dependable systems that turn complex operational requirements into working software.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#projects" className="inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
                Explore my work <ArrowDownRight size={16} aria-hidden="true" />
              </a>
              <a href="mailto:eniolaoluwaseyi95@gmail.com" className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-6 py-3.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary">
                Let’s connect <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
            <div className="mt-8 flex items-center gap-2 text-xs text-muted-foreground">
              <CheckCircle2 size={14} className="text-primary" aria-hidden="true" />
              <span>Open to backend software engineering and cloud platform opportunities</span>
            </div>
          </motion.div>

          <motion.aside
            className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-[0_24px_70px_-48px_rgba(20,40,30,0.28)] md:p-7 lg:col-span-4"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: 'easeOut' }}
            aria-label="Engineering focus areas"
          >
            <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-primary/5" />
            <div className="relative flex items-center justify-between border-b border-border pb-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">What I work on</span>
              <span className="font-mono text-[10px] text-primary">01 — 03</span>
            </div>
            <div className="relative divide-y divide-border">
              {focusAreas.map((area) => (
                <div key={area.number} className="py-5">
                  <span className="font-mono text-[10px] text-primary">{area.number}</span>
                  <h2 className="mt-2 text-sm font-semibold">{area.title}</h2>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">{area.detail}</p>
                </div>
              ))}
            </div>
            <div className="relative border-t border-border pt-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">Currently deepening</p>
              <p className="mt-2 text-sm font-medium">Cloud architecture & network security</p>
              <p className="mt-1 text-xs text-muted-foreground">M.Sc. Network Management and Cloud Computing</p>
            </div>
          </motion.aside>
        </div>

        <div className="mt-16 grid gap-5 border-y border-border py-6 sm:grid-cols-3 sm:gap-8">
          {highlights.map((item, index) => (
            <div key={item.label} className={index > 0 ? 'sm:border-l sm:border-border sm:pl-8' : ''}>
              <p className="font-display text-5xl leading-none tracking-tight text-primary md:text-6xl">{item.value}</p>
              <p className="mt-2 max-w-[13rem] font-mono text-[9px] uppercase leading-5 tracking-[0.13em] text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 max-w-3xl text-[10px] leading-5 text-muted-foreground">Selected outcomes from software engineering work at Custodian Global Consult. The experience section provides the project and delivery context.</p>
      </div>
    </section>
  )
}

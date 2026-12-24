import { motion } from 'framer-motion'

export function About() {
  return (
    <section id="about" className="section-padding">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-16">
        <motion.div
          className="lg:col-span-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow">Engineering profile</p>
          <h2 className="mt-5 font-display text-4xl font-medium leading-tight tracking-tight md:text-5xl">
            From architecture to reliable delivery.
          </h2>
        </motion.div>

        <motion.div
          className="space-y-6 lg:col-span-7 lg:col-start-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="text-lg leading-8 text-foreground md:text-xl md:leading-9">
            I’m a software engineer with 4+ years of experience across backend development, API engineering, cloud infrastructure, automation, and production technology platforms. I work across the engineering lifecycle: understanding requirements, designing systems, implementing services, and supporting deployment.
          </p>
          <p className="text-base leading-7 text-muted-foreground">
            My experience includes Go and Python services, event-driven systems, AWS infrastructure, containerisation, CI/CD, data processing, network security, and machine-learning prototypes. I enjoy engineering dependable platforms while keeping the operational and business context in view.
          </p>
          <p className="text-base leading-7 text-muted-foreground">
            I’m currently pursuing an M.Sc. in Network Management and Cloud Computing at Middlesex University Dubai, deepening my focus on cloud architecture, distributed systems, and cybersecurity.
          </p>
          <div className="grid gap-3 pt-2 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-card/60 p-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Engineering approach</span>
              <p className="mt-2 text-sm leading-6">Clear system boundaries, maintainable code, automation, and measurable outcomes.</p>
            </div>
            <div className="rounded-xl border border-border bg-card/60 p-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Core interests</span>
              <p className="mt-2 text-sm leading-6">Backend platforms, cloud engineering, distributed systems, and applied AI.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

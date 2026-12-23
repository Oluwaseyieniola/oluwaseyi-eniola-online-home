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
          <p className="section-eyebrow">A little about me</p>
          <h2 className="mt-5 font-display text-4xl font-medium leading-tight tracking-tight md:text-5xl">
            I care about the whole system.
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
            I’m a software engineer with four years of professional experience building APIs, integrations, automation, and cloud-hosted platforms. I work closely with stakeholders to turn business needs into software that is useful, reliable, and ready to run.
          </p>
          <p className="text-base leading-7 text-muted-foreground">
            My work spans event-driven services, machine-learning prototypes, network security, and mobile products. I’m currently completing an M.Sc. in Network Management and Cloud Computing at Middlesex University Dubai.
          </p>
          <div className="grid gap-3 pt-2 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-card/60 p-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Approach</span>
              <p className="mt-2 text-sm leading-6">Practical engineering, clear communication, steady delivery.</p>
            </div>
            <div className="rounded-xl border border-border bg-card/60 p-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Focus</span>
              <p className="mt-2 text-sm leading-6">Backend systems, cloud platforms, and the details between them.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

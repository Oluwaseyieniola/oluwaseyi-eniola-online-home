import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const principles = [
  { number: '01', title: 'Think in systems', detail: 'Understand the full path from requirements and architecture to operations and reliability.' },
  { number: '02', title: 'Build for the real world', detail: 'Prioritise maintainability, security, observability, and the people who operate the software.' },
  { number: '03', title: 'Measure the outcome', detail: 'Connect engineering decisions to performance, efficiency, and meaningful business results.' },
]

export function About() {
  return (
    <section id="about" className="section-padding border-y border-border bg-card/45">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div className="lg:col-span-4" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}>
          <p className="section-eyebrow">A little about me</p>
          <h2 className="mt-5 font-display text-5xl font-medium leading-[0.95] tracking-tight md:text-6xl">Good engineering is a <span className="italic text-primary">team sport.</span></h2>
          <a href="https://linkedin.com/in/oluwaseyi-ogunjinmi-405055216/" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-foreground">
            Connect on LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </motion.div>

        <motion.div className="space-y-6 lg:col-span-7 lg:col-start-6" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6, delay: 0.1 }}>
          <p className="text-lg leading-8 text-foreground md:text-xl md:leading-9">
            I’m a software engineer working across backend development, API engineering, cloud infrastructure, automation, and production technology platforms. I enjoy taking complex requirements and turning them into dependable systems that teams can operate with confidence.
          </p>
          <p className="text-base leading-8 text-muted-foreground">
            My hands-on work spans Go and Python services, event-driven systems, AWS infrastructure, containerisation, CI/CD, data processing, network security, and applied machine-learning prototypes. I’m interested in the engineering decisions behind a product: architecture, trade-offs, reliability, and how the system creates value.
          </p>
          <p className="text-base leading-8 text-muted-foreground">
            I’m currently pursuing an M.Sc. in Network Management and Cloud Computing at Middlesex University Dubai, building deeper expertise in cloud architecture, distributed systems, and cybersecurity.
          </p>
          <div className="grid gap-3 pt-3 sm:grid-cols-3">
            {principles.map((item) => (
              <article key={item.number} className="border-t border-primary/50 pt-4">
                <span className="font-mono text-[10px] text-primary">{item.number}</span>
                <h3 className="mt-3 text-sm font-semibold">{item.title}</h3>
                <p className="mt-2 text-xs leading-6 text-muted-foreground">{item.detail}</p>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

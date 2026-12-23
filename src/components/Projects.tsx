import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const capabilities = [
  {
    number: '01',
    title: 'AI Nutrition Engine',
    description: 'Machine-learning models use UAE dietary patterns and regional food databases to generate personalised meal plans.',
  },
  {
    number: '02',
    title: 'Real-Time Biomarker Tracking',
    description: 'Wearable and lab data help refine nutritional recommendations as health signals change.',
  },
  {
    number: '03',
    title: 'UAE-First Food Intelligence',
    description: 'Local cuisines, supermarket products, and restaurant menus support more accurate macro tracking.',
  },
]

const otherProjects = [
  {
    number: '02',
    title: 'AI Network Intrusion Detection',
    category: 'Machine learning · Network security',
    description: 'Compared Decision Tree, Random Forest, and MLP classifiers on 148,517 NSL-KDD records. The MLP prototype reached 78.34% accuracy, with 97.24% precision and 63.76% recall.',
    detail: 'Python · PyTorch · scikit-learn · TCP/IPv4',
  },
  {
    number: '03',
    title: 'Enterprise LAN Design',
    category: 'Network architecture · Security',
    description: 'Designed a secure network for 60 workstations across three departments, covering topology, IP addressing, redundancy, access, and maintenance.',
    detail: 'Network architecture · Security controls',
  },
  {
    number: '04',
    title: 'Check-outless Delivery System',
    category: 'Automation · B.Sc. thesis',
    description: 'Designed a retail and delivery system bringing together software, sensors, automated identification, and intelligent transaction processing.',
    detail: 'Computer science · Intelligent systems',
  },
]

export function Projects() {
  return (
    <section id="projects" className="section-padding border-y border-border bg-card/30">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <p className="section-eyebrow">Selected work</p>
            <h2 className="mt-5 font-display text-4xl font-medium tracking-tight md:text-6xl">Projects with purpose.</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted-foreground md:text-right">
            A mix of production platforms and technical explorations across health, machine learning, and infrastructure.
          </p>
        </motion.div>

        <motion.article
          className="overflow-hidden rounded-3xl border border-border bg-background"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid lg:grid-cols-12">
            <div className="p-6 md:p-9 lg:col-span-7 lg:p-12">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-primary/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-primary">Flagship project</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Precision nutrition · UAE</span>
              </div>
              <h3 className="mt-7 font-display text-4xl font-semibold tracking-tight md:text-6xl">ChainCooperation</h3>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
                A precision nutrition system built for the UAE: AI-driven dietary analysis, live biomarker signals, and hyper-local food intelligence come together to make personalised nutrition more practical at scale.
              </p>
              <a
                href="https://chaincooperation.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-foreground"
              >
                Visit chaincooperation.com <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="border-t border-border bg-card/60 p-5 md:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
              <div className="rounded-2xl border border-border bg-background p-5 md:p-6">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">System inputs</span>
                  <span className="font-mono text-[10px] text-primary">UAE / PERSONALISED</span>
                </div>
                <div className="space-y-3 py-5">
                  {[
                    ['01', 'Food context', 'Local cuisines · groceries · menus'],
                    ['02', 'Health signals', 'Wearables · lab data · biomarkers'],
                  ].map(([number, title, detail]) => (
                    <div key={number} className="flex items-start gap-3 rounded-xl border border-border bg-card/70 p-3.5">
                      <span className="font-mono text-[10px] text-primary">{number}</span>
                      <div>
                        <p className="text-sm font-medium">{title}</p>
                        <p className="mt-1 text-xs leading-5 text-muted-foreground">{detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl bg-primary p-4 text-primary-foreground">
                  <span className="font-mono text-[9px] uppercase tracking-[0.15em]">AI nutrition engine</span>
                  <p className="mt-1.5 text-sm font-semibold">Personalised meal plans</p>
                  <p className="mt-1 text-xs opacity-80">Recommendations shaped by food and health data</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid border-t border-border md:grid-cols-3">
            {capabilities.map((item, index) => (
              <div key={item.number} className={`p-5 md:p-7 ${index > 0 ? 'border-t border-border md:border-l md:border-t-0' : ''}`}>
                <span className="font-mono text-xs text-primary">{item.number}</span>
                <h4 className="mt-4 text-sm font-semibold leading-5">{item.title}</h4>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </motion.article>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {otherProjects.map((project, index) => (
            <motion.article
              key={project.title}
              className="flex h-full flex-col rounded-2xl border border-border bg-background/80 p-5 md:p-6"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-primary">{project.number}</span>
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">{project.category}</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-medium leading-tight">{project.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{project.description}</p>
              <p className="mt-5 border-t border-border pt-4 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">{project.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

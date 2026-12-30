import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const otherProjects = [
  {
    number: '02',
    title: 'Multi-merchant Payment Gateway',
    category: 'Fintech · Backend engineering · Payments',
    description: 'A Go-based payment gateway foundation built around merchant API-key authentication, merchant-scoped payment intents, PostgreSQL persistence, and idempotent request handling. Includes request correlation, audit events, health endpoints, and an embedded local dashboard. The current implementation records and retrieves payment intents; it does not process card payments or move funds.',
    detail: 'Go · PostgreSQL · pgx · Docker Compose · REST APIs',
    status: 'Local development · API foundation',
    link: 'https://github.com/Oluwaseyieniola/Not-so-smart-contracts/tree/main/gateway',
    linkLabel: 'Explore repository',
    image: '/images/payment-gateway-architecture.svg',
    imageAlt: 'Architecture diagram showing merchant systems and a local dashboard connecting to a Go API and PostgreSQL',
  },
  {
    number: '03',
    title: 'Kubernetes AI Assistant',
    category: 'Go · Kubernetes · AI tooling',
    description: 'A Go-based project exploring an AI assistant for Kubernetes environments. It reflects an interest in combining backend engineering with practical cloud-native tooling.',
    detail: 'Go · Kubernetes · AI-assisted tooling',
    status: 'Open-source project',
    link: 'https://github.com/Oluwaseyieniola/Kubernetes-AI-assistant-with-Golang',
    linkLabel: 'View source',
  },
  {
    number: '04',
    title: 'Go OTP Package',
    category: 'Backend · Authentication · Messaging',
    description: 'A reusable Go package for generating and validating numeric or alphanumeric one-time passwords. It supports configurable expiry, in-memory OTP management, Kafka delivery, and thread-safe operations.',
    detail: 'Go · Kafka · Concurrency · OTP validation',
    status: 'Open-source package',
    link: 'https://github.com/Oluwaseyieniola/golang-OTP-package',
    linkLabel: 'View source',
  },
  {
    number: '05',
    title: 'MyItura — Telemedicine Mobile App',
    category: 'Mobile engineering · Digital health',
    description: 'Contributed to a Flutter-based telemedicine application built to make healthcare services more accessible through a mobile experience. The product grew to serve more than 100,000 users.',
    detail: 'Flutter · Mobile application development',
    status: 'Product experience',
    link: 'https://myitura.com',
    linkLabel: 'Visit MyItura',
    image: '/images/myitura-product.svg',
    imageAlt: 'MyItura digital healthcare product visual showing lab tests, doctor consultations, and the Itura AI assistant',
  },
  {
    number: '06',
    title: 'Blockchain Implementation in Go',
    category: 'Go · Blockchain · Distributed systems',
    description: 'An advanced blockchain implementation exploring core ledger and node concepts, including wallets, key pairs, nodes, transactions, UTXOs, block iteration, mining, and UTXO-set reindexing.',
    detail: 'Go · Wallets · Transactions · UTXO · Nodes',
    status: 'Implementation',
    link: 'https://github.com/Oluwaseyieniola/Not-so-smart-contracts/tree/main/Complete_GO_Blockchain',
    linkLabel: 'View source',
  },
  {
    number: '07',
    title: 'SentinelX — Cloud Detection Platform',
    category: 'Cloud engineering · Security',
    description: 'An enterprise-focused security platform in development, designed around event ingestion, detection pipelines, and AWS-native infrastructure. The current engineering work focuses on the ingestion service, data model, and repeatable deployment foundations.',
    detail: 'Go · Python · AWS · Terraform · Docker',
    status: 'In development',
  },
  {
    number: '08',
    title: 'Multi-tenant Ticketing Platform',
    category: 'Backend · SaaS architecture',
    description: 'A global ticketing and event-management platform in development, with a multi-tenant architecture for organisers, events, registrations, and operational workflows.',
    detail: 'Backend services · APIs · Cloud architecture',
    status: 'In development',
  },
  {
    number: '09',
    title: 'AI Network Intrusion Detection',
    category: 'Machine learning · Network security',
    description: 'Evaluated Decision Tree, Random Forest, and MLP classifiers using NSL-KDD network traffic data. The MLP experiment reached 78.34% accuracy, 97.24% precision, and 63.76% recall.',
    detail: 'Python · PyTorch · scikit-learn · NSL-KDD',
    status: 'Academic prototype',
  },
  {
    number: '10',
    title: 'Enterprise LAN Design',
    category: 'Network architecture · Security',
    description: 'Designed a secure network for 60 workstations across three departments, covering topology, IP addressing, segmentation, redundancy, access control, and maintenance.',
    detail: 'Network architecture · VLANs · Security controls',
    status: 'Academic project',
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
            <h2 className="mt-5 font-display text-4xl font-medium tracking-tight md:text-6xl">Systems in progress. Problems worth solving.</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted-foreground md:text-right">
            A selection of engineering projects, product experience, platform development, and applied research. Each entry distinguishes shipped product experience from open-source work, prototypes, and projects still in development.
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
                <span className="rounded-full bg-primary/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-primary">Founder-led initiative</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Food intelligence · Precision nutrition</span>
              </div>
              <h3 className="mt-7 font-display text-4xl font-semibold tracking-tight md:text-6xl">Chain Cooperation</h3>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
                Building the foundations of a Food Intelligence and Precision Nutrition platform. Agricultural Intelligence sits at the base: connecting farm operations, traceability, crop and quality data with the wider food supply chain. The long-term direction is to connect food-system evidence with nutrition research and individual dietary context.
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">
                The initiative is in its early-stage development and partnership phase. The platform vision includes farm data interoperability, food provenance, and data-informed nutrition; these are development goals, not claims of fully deployed product capabilities.
              </p>
              <a href="https://chaincooperation.com" target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-foreground">
                Visit Chain Cooperation <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="border-t border-border bg-card/60 p-5 md:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
              <div className="rounded-2xl border border-border bg-background p-3 md:p-4">
                <img src="/images/chain-cooperation.svg" alt="Chain Cooperation farm-to-food intelligence visual connecting agriculture, traceability, food intelligence, and precision nutrition" className="mb-4 aspect-video w-full rounded-xl border border-border object-cover" loading="lazy" />
                <div className="rounded-xl p-2 md:p-3">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Platform foundation</span>
                  <span className="font-mono text-[10px] text-primary">01 / 04</span>
                </div>
                <div className="space-y-3 py-5">
                  {[
                    ['01', 'Agricultural intelligence', 'Farm operations · crop · soil · water'],
                    ['02', 'Traceability', 'Harvest · handling · storage · distribution'],
                    ['03', 'Food intelligence', 'Quality · provenance · food composition'],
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
                  <span className="font-mono text-[9px] uppercase tracking-[0.15em]">Long-term direction</span>
                  <p className="mt-1.5 text-sm font-semibold">Precision nutrition</p>
                  <p className="mt-1 text-xs opacity-80">Connecting food-system intelligence with human nutrition needs</p>
                </div>
                </div>
              </div>
            </div>
          </div>
        </motion.article>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {otherProjects.map((project, index) => (
            <motion.article
              key={project.title}
              className="flex h-full flex-col rounded-2xl border border-border bg-background/80 p-5 md:p-6"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-primary">{project.number}</span>
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">{project.category}</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-medium leading-tight">{project.title}</h3>
              {project.image && (
                <img
                  src={project.image}
                  alt={project.imageAlt || `${project.title} project visual`}
                  className="mt-4 aspect-video w-full rounded-xl border border-border bg-[#0b1424] object-cover"
                  loading="lazy"
                />
              )}
              <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{project.description}</p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">{project.detail}</p>
                <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground">{project.status}</span>
              </div>
              {project.link && (
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-foreground">
                  {project.linkLabel} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

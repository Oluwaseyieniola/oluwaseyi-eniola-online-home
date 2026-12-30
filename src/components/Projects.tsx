import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    number: '01',
    title: 'Chain Cooperation',
    category: 'Founder-led initiative · Food intelligence · Precision nutrition',
    description: 'Building the foundations of a Food Intelligence and Precision Nutrition platform. Agricultural Intelligence sits at the base: connecting farm operations, traceability, crop and quality data with the wider food supply chain. The long-term direction is to connect food-system evidence with nutrition research and individual dietary context.',
    detail: 'Agricultural intelligence · Traceability · Food systems',
    status: 'Early-stage development',
    link: 'https://chaincooperation.com',
    linkLabel: 'Visit Chain Cooperation',
  },
  {
    number: '02',
    title: 'Multi-merchant Payment Gateway',
    category: 'Fintech · Backend engineering · Payments',
    description: 'A Go-based payment gateway foundation built around merchant API-key authentication, merchant-scoped payment intents, PostgreSQL persistence, and idempotent request handling. Includes request correlation, audit events, health endpoints, and an embedded local dashboard. The current implementation records and retrieves payment intents; it does not process card payments or move funds.',
    detail: 'Go · PostgreSQL · pgx · Docker Compose · REST APIs',
    status: 'Local development · API foundation',
    link: 'https://github.com/Oluwaseyieniola/Not-so-smart-contracts/tree/main/gateway',
    linkLabel: 'Explore repository',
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

function ProjectTrack({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div className="flex shrink-0 gap-4 pr-4" aria-hidden={duplicate || undefined}>
      {projects.map((project) => (
        <article
          key={project.number}
          className="flex w-[min(82vw,420px)] shrink-0 flex-col rounded-2xl border border-border bg-background p-5 md:w-[420px] md:p-6"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs text-primary">{project.number}</span>
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">{project.category}</span>
          </div>
          <h3 className="mt-6 min-h-[3.5rem] font-display text-2xl font-medium leading-tight">{project.title}</h3>
          <p className="mt-4 flex-1 text-sm leading-6 text-muted-foreground">{project.description}</p>
          <div className="mt-6 border-t border-border pt-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">{project.detail}</p>
            <span className="mt-3 inline-flex rounded-full border border-border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground">{project.status}</span>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={duplicate ? -1 : undefined}
                className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-foreground"
              >
                {project.linkLabel} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  )
}

export function Projects() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="projects" className="section-padding overflow-hidden border-y border-border bg-card/30">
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

        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-card/30 to-transparent md:w-16" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-card/30 to-transparent md:w-16" />
          <div className="flex w-max">
            <motion.div
              className="flex"
              animate={shouldReduceMotion ? undefined : { x: ['0%', '-50%'] }}
              transition={shouldReduceMotion ? undefined : { duration: 75, ease: 'linear', repeat: Infinity }}
            >
              <ProjectTrack />
              <ProjectTrack duplicate />
            </motion.div>
          </div>
        </div>
        <p className="mt-5 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
          A moving index of selected work · Select a project to explore
        </p>
      </div>
    </section>
  )
}

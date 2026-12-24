import { motion } from 'framer-motion'

const experiences = [
  {
  role: 'Technology Lead / Software Engineer',
  company: 'Yellowfield Resources',
  period: 'Dec 2024 — Present',
  summary: [
    'Led the design and development of scalable technology platforms, including ticketing and registration systems for live events.',
    'Engineered cloud infrastructure and automated deployment workflows using AWS, Docker, Terraform, and CI/CD pipelines.',
    'Translated business requirements into reliable software architectures, automation, and infrastructure solutions.',
    'Improved operational efficiency through cloud infrastructure management, deployment automation, and process optimisation.',
  ],
  details: 'AWS EC2 · RDS · S3 · Docker · Terraform · GitHub Actions · IAM · CloudWatch',
},
  {
    role: 'Software Engineer',
    company: 'Custodian Global Consult',
    period: 'Jan 2023 — Dec 2024',
    summary: ['Designed REST APIs, database integrations, and automation workflows.', 'Used Kafka and event-driven architecture for asynchronous communication.', 'Coordinated technical requirements for programmes across three African countries.'],
    details: 'REST APIs · Kafka · SQL · Integrations · Automation',
  },
  {
    role: 'Open Source Technical Writer',
    company: 'AppFlowy',
    period: 'Oct 2023 — Nov 2023',
    summary: ['Created technical documentation and developer tutorials on software engineering concepts and practical workflows.'],
    details: 'Technical documentation · Developer education',
  },
  {
    role: 'Mobile App Developer Intern',
    company: 'Techbeaver',
    period: 'Jul 2022 — Nov 2022',
    summary: ['Contributed Flutter and Dart features to MyItura, a healthcare-focused mobile application used in Lagos.', 'Supported testing and iterative delivery.'],
    details: 'Flutter · Dart · Mobile development',
  },
  {
    role: 'Python Programmer Intern',
    company: 'New Horizon, Lagos',
    period: 'Jul 2021 — Sep 2021',
    summary: ['Developed Python solutions using structured programming, scripting, and data-processing techniques.'],
    details: 'Python · Scripting · Data processing',
  },
]

export function Work() {
  return (
    <section id="experience" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mb-10 grid gap-5 md:mb-14 md:grid-cols-2 md:items-end"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <p className="section-eyebrow">Experience</p>
            <h2 className="mt-5 font-display text-4xl font-medium tracking-tight md:text-6xl">Built in the real world.</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted-foreground md:justify-self-end">
            From live event systems to cross-border integrations, I enjoy taking work from the first requirement through to delivery.
          </p>
        </motion.div>

        <div className="border-t border-border">
          {experiences.map((item, index) => (
            <motion.article
              key={`${item.company}-${item.period}`}
              className="grid gap-4 border-b border-border py-6 md:grid-cols-12 md:gap-8 md:py-8"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.2) }}
            >
              <div className="md:col-span-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{item.period}</p>
                <h3 className="mt-3 text-lg font-medium leading-snug">{item.role}</h3>
                <p className="mt-1 text-sm text-primary">{item.company}</p>
              </div>
              <div className="md:col-span-8">
                {Array.isArray(item.summary) ? (\n                  <ul className="space-y-2 text-sm leading-6 text-muted-foreground">{item.summary.map((point) => <li key={point} className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" /><span>{point}</span></li>)}</ul>\n                ) : <p className="text-sm leading-6 text-muted-foreground">{item.summary}</p>}
                <p className="mt-4 font-mono text-[10px] leading-5 text-muted-foreground/80">{item.details}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

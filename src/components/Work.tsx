import { motion } from 'framer-motion'

const experiences = [
  {
    role: 'Technology Lead / Software Engineer',
    company: 'Yellowfield Resources',
    period: 'Dec 2024 — Present',
    summary: [
      'Led the design and development of technology platforms, including ticketing and registration systems for live events.',
      'Built and maintained cloud infrastructure and deployment workflows using AWS, Docker, Terraform, and GitHub Actions.',
      'Translated operational requirements into maintainable application, automation, and infrastructure solutions.',
      'Supported reliable event operations through cloud infrastructure management, access controls, and deployment improvements.',
    ],
    details: 'AWS EC2 · RDS · S3 · Docker · Terraform · GitHub Actions · IAM · CloudWatch',
  },
  {
    role: 'Software Engineer',
    company: 'Custodian Global Consult',
    period: 'Jan 2023 — Dec 2024',
    summary: [
      'Designed and developed backend services, REST APIs, database integrations, and automation workflows for business applications using Go and Python.',
      'Contributed to data-processing systems handling more than 10TB of data and helped improve processing performance by 40%.',
      'Supported an AWS migration that reduced recurring manual operational effort by approximately 40 hours per month.',
      'Improved containerised delivery workflows, reducing deployment cycles from four weeks to four days.',
      'Applied Kafka and event-driven architecture to support asynchronous service communication and data-processing workflows.',
      'Contributed to technical delivery and requirements coordination for programmes across three African countries.',
    ],
    details: 'Go · Python · Kafka · REST APIs · SQL · AWS · Docker · Kubernetes · Automation',
  },
  {
    role: 'Open Source Technical Writer',
    company: 'AppFlowy',
    period: 'Oct 2023 — Nov 2023',
    summary: ['Created technical documentation and developer tutorials to explain software engineering concepts and practical workflows.'],
    details: 'Technical documentation · Developer education',
  },
  {
    role: 'Mobile App Developer Intern',
    company: 'Techbeaver',
    period: 'Jul 2022 — Nov 2022',
    summary: ['Contributed Flutter and Dart features to MyItura, a healthcare-focused mobile application, and supported testing and iterative delivery.'],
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
        <motion.div className="mb-10 grid gap-5 md:mb-14 md:grid-cols-2 md:items-end" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.55 }}>
          <div>
            <p className="section-eyebrow">Career history</p>
            <h2 className="mt-5 font-display text-5xl font-medium tracking-tight md:text-7xl">Experience that ships.</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted-foreground md:justify-self-end">
            Backend development, data processing, cloud migration, and deployment automation — with measurable outcomes from production engineering work.
          </p>
        </motion.div>

        <div className="border-t border-border">
          {experiences.map((item, index) => (
            <motion.article key={`${item.company}-${item.period}`} className="grid gap-5 border-b border-border py-7 md:grid-cols-12 md:gap-8 md:py-9" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.2) }}>
              <div className="md:col-span-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-muted-foreground">{item.period}</p>
                <h3 className="mt-3 text-lg font-semibold leading-snug">{item.role}</h3>
                <p className="mt-1 text-sm font-medium text-primary">{item.company}</p>
              </div>
              <div className="md:col-span-8">
                <ul className="space-y-2.5 text-sm leading-7 text-muted-foreground">
                  {item.summary.map((point) => <li key={point} className="flex gap-3"><span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" /><span>{point}</span></li>)}
                </ul>
                <p className="mt-4 border-t border-border pt-3 font-mono text-[9px] leading-5 tracking-[0.06em] text-muted-foreground">{item.details}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

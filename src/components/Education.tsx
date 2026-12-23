import { motion } from 'framer-motion'

const education = [
  {
    degree: 'M.Sc. Network Management and Cloud Computing',
    school: 'Middlesex University Dubai',
    period: 'Jan 2026 — Present',
    detail: 'Cloud computing · Distributed systems · Network security · Cybersecurity · Machine learning',
  },
  {
    degree: 'B.Sc. Computer Science',
    school: 'Bowen University, Nigeria',
    period: 'Sep 2019 — Jul 2023',
    detail: 'Thesis: Development of Check-outless Delivery Systems · Programmer of the Year, 2023',
  },
]

export function Education() {
  return (
    <section id="education" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mb-10 md:mb-14"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
        >
          <p className="section-eyebrow">Education</p>
          <h2 className="mt-5 font-display text-4xl font-medium tracking-tight md:text-6xl">Learning in motion.</h2>
        </motion.div>

        <div className="grid gap-4 lg:grid-cols-2">
          {education.map((item, index) => (
            <motion.article
              key={item.degree}
              className="rounded-2xl border border-border bg-card/60 p-5 md:p-7"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-xs text-primary">0{index + 1}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">{item.period}</span>
              </div>
              <h3 className="mt-7 font-display text-2xl font-medium leading-tight md:text-3xl">{item.degree}</h3>
              <p className="mt-2 text-sm text-primary">{item.school}</p>
              <p className="mt-5 border-t border-border pt-4 text-xs leading-6 text-muted-foreground">{item.detail}</p>
            </motion.article>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-7">
          <div>
            <p className="text-sm font-medium">Python Programmer Certification</p>
            <p className="mt-1 text-xs text-muted-foreground">New Horizon, Lagos</p>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">Professional certification</span>
        </div>
      </div>
    </section>
  )
}

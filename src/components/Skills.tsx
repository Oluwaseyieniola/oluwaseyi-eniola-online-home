import { motion } from 'framer-motion'

const skillGroups = [
  {
    title: 'Backend & architecture',
    skills: ['REST APIs', 'API design', 'Microservices', 'Distributed systems', 'Event-driven architecture', 'Automation'],
  },
  {
    title: 'Languages',
    skills: ['Python', 'Golang', 'SQL', 'JavaScript', 'PHP', 'Dart'],
  },
  {
    title: 'Cloud & delivery',
    skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Linux', 'Terraform', 'GitHub Actions'],
  },
  {
    title: 'Data engineering & ML',
    skills: ['MySQL', 'MongoDB', 'Kafka', 'PyTorch', 'scikit-learn', 'Feature engineering'],
  },
  {
    title: 'Security & networking',
    skills: ['Network security', 'Vulnerability analysis', 'VPN/IPsec', 'ACLs', 'Intrusion detection', 'TCP/IP'],
  },
  {
    title: 'Delivery & collaboration',
    skills: ['Technical documentation', 'Requirements analysis', 'Postman', 'Stakeholder collaboration', 'Iterative delivery'],
  },
]

export function Skills() {
  return (
    <section id="expertise" className="section-padding border-y border-border bg-card/30">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mb-10 md:mb-14"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
        >
          <p className="section-eyebrow">Technical toolkit</p>
          <h2 className="mt-5 font-display text-4xl font-medium tracking-tight md:text-6xl">A practical engineering toolkit.</h2>
        </motion.div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => (
            <motion.article
              key={group.title}
              className="bg-background p-5 md:p-6"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-primary">0{index + 1}</span>
              <h3 className="mt-4 text-sm font-semibold">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted-foreground">{skill}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

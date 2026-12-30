import { motion } from 'framer-motion'
import { ArrowUpRight, BookOpen } from 'lucide-react'

const articles = [
  { title: 'Importing documents in AppFlowy Editor', date: 'Nov 21, 2023', topic: 'Flutter · Editor architecture', description: 'A practical guide to initializing AppFlowy Editor content from JSON, Markdown, and Quill Delta.', href: 'https://newtechs.hashnode.dev/importing-documents-in-appflowy-editor' },
  { title: 'AppFlowy: Feature of the week', date: 'Oct 30, 2023', topic: 'Flutter · Developer experience', description: 'Explores customization of AppFlowy Editor features, including keyboard shortcuts, themes, and editor components.', href: 'https://newtechs.hashnode.dev/appflowy-feature-of-the-week' },
  { title: 'Breaking bounds: Building secure workspaces with AppFlowy and Flutter', date: 'Oct 21, 2023', topic: 'Flutter · Open source · Privacy', description: 'An introduction to combining AppFlowy’s structured workspace capabilities with Flutter to build customizable applications.', href: 'https://newtechs.hashnode.dev/breaking-bounds-building-secure-workspaces-for-personalized-projects-with-appflowy-and-flutter' },
  { title: 'A Date with Data Privacy: Exploring AppFlowy’s commitment to secure project management', date: 'Oct 19, 2023', topic: 'Data privacy · Open source', description: 'A developer-oriented overview of AppFlowy’s approach to privacy, collaboration, extensibility, and project management.', href: 'https://newtechs.hashnode.dev/a-date-with-data-privacy-exploring-appflowys-commitment-to-secure-project-management' },
]

export function Writing() {
  return (
    <section id="writing" className="section-padding border-y border-border bg-card/30">
      <div className="mx-auto max-w-7xl">
        <motion.div className="mb-10 grid gap-5 md:mb-14 md:grid-cols-2 md:items-end" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.55 }}>
          <div>
            <p className="section-eyebrow">Technical writing</p>
            <h2 className="mt-5 font-display text-5xl font-medium tracking-tight md:text-7xl">Sharing what I learn.</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted-foreground md:justify-self-end">Notes and tutorials from my open-source writing work with AppFlowy, covering Flutter editor development, customization, and data privacy.</p>
        </motion.div>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
          {articles.map((article, index) => (
            <motion.article key={article.href} className="flex h-full flex-col bg-background p-5 md:p-7" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.4, delay: index * 0.05 }}>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-primary"><BookOpen size={13} aria-hidden="true" /> Article 0{index + 1}</span>
                <span className="font-mono text-[10px] text-muted-foreground">{article.date}</span>
              </div>
              <h3 className="mt-6 text-lg font-semibold leading-snug">{article.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">{article.description}</p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-muted-foreground">{article.topic}</span>
                <a href={article.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-medium text-primary transition-colors hover:text-foreground">Read article <ArrowUpRight size={13} aria-hidden="true" /></a>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="mt-6"><a href="https://newtechs.hashnode.dev/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground transition-colors hover:text-primary">Explore all writing on Hashnode <ArrowUpRight size={13} aria-hidden="true" /></a></div>
      </div>
    </section>
  )
}

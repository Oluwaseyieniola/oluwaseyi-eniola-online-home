import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export function Contact() {
  return (
    <section id="contact" className="section-padding border-t border-border bg-card/30">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="rounded-3xl border border-border bg-background p-6 md:p-10 lg:p-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
        >
          <p className="section-eyebrow">Contact</p>
          <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h2 className="font-display text-5xl font-medium leading-[0.98] tracking-tight md:text-7xl">
                Have a good problem to solve<span className="text-primary">?</span>
              </h2>
              <p className="mt-6 max-w-xl text-sm leading-6 text-muted-foreground md:text-base md:leading-7">
                I’m open to conversations about backend engineering, cloud platforms, and thoughtful products. Reach out and tell me what you’re building.
              </p>
            </div>
            <a
              href="mailto:eniolaoluwaseyi95@gmail.com"
              className="inline-flex w-fit items-center gap-3 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 lg:col-span-4 lg:justify-self-end"
            >
              Send me an email <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="mt-10 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            <a href="mailto:eniolaoluwaseyi95@gmail.com" className="text-sm text-muted-foreground transition-colors hover:text-primary">eniolaoluwaseyi95@gmail.com</a>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <a href="https://github.com/Oluwaseyieniola" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-primary">
                GitHub <ArrowUpRight size={12} aria-hidden="true" />
              </a>
              <a href="https://linkedin.com/in/oluwaseyi-ogunjinmi-405055216/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-primary">
                LinkedIn <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>

        <footer className="mt-8 flex flex-col gap-2 text-[10px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Oluwaseyi Ogunjinmi</span>
          <span className="font-mono uppercase tracking-[0.12em]">Software · Systems · Scale</span>
        </footer>
      </div>
    </section>
  )
}

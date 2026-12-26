import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'

export function Contact() {
  return (
    <section id="contact" className="section-padding border-t border-border bg-card/45">
      <div className="mx-auto max-w-7xl">
        <motion.div className="relative overflow-hidden rounded-3xl border border-border bg-[#183d31] p-7 text-[#f8f6ef] md:p-12 lg:p-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.55 }}>
          <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-8 -top-12 h-56 w-56 rounded-full border border-white/10" />
          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">Start a conversation</p>
              <h2 className="mt-7 font-display text-6xl font-medium leading-[0.88] tracking-tight md:text-8xl">Let’s build<br /><span className="italic text-[#c4d9c8]">something useful.</span></h2>
              <p className="mt-7 max-w-xl text-sm leading-7 text-white/70 md:text-base">
                I’m interested in software engineering roles where thoughtful architecture, dependable delivery, and practical problem-solving matter. If you’re building something ambitious, I’d like to hear about it.
              </p>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <a href="mailto:eniolaoluwaseyi95@gmail.com" className="inline-flex items-center gap-3 rounded-full bg-[#f8f6ef] px-6 py-4 text-sm font-semibold text-[#183d31] transition-transform hover:-translate-y-1">
                <Mail size={16} aria-hidden="true" /> Email me <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="relative mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <a href="mailto:eniolaoluwaseyi95@gmail.com" className="text-sm text-white/75 transition-colors hover:text-white">eniolaoluwaseyi95@gmail.com</a>
            <div className="flex flex-wrap gap-5">
              <a href="https://github.com/Oluwaseyieniola" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs text-white/70 transition-colors hover:text-white"><Github size={14} aria-hidden="true" /> GitHub <ArrowUpRight size={12} aria-hidden="true" /></a>
              <a href="https://linkedin.com/in/oluwaseyi-ogunjinmi-405055216/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs text-white/70 transition-colors hover:text-white"><Linkedin size={14} aria-hidden="true" /> LinkedIn <ArrowUpRight size={12} aria-hidden="true" /></a>
            </div>
          </div>
        </motion.div>

        <footer className="mt-8 flex flex-col gap-2 text-[10px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Oluwaseyi Ogunjinmi</span>
          <span className="font-mono uppercase tracking-[0.14em]">Software · Systems · Scale</span>
        </footer>
      </div>
    </section>
  )
}

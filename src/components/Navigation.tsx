import { useState } from 'react'
import { Github, Linkedin, Menu, X } from 'lucide-react'

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'education', label: 'Education' },
]

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#home" className="group flex items-center gap-3" aria-label="Oluwaseyi Ogunjinmi, home">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-display text-lg font-semibold text-primary-foreground">O.</span>
          <span className="flex flex-col leading-tight">
            <span className="font-sans text-sm font-semibold tracking-tight">Oluwaseyi Ogunjinmi</span>
            <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.15em] text-muted-foreground">Software engineer</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="text-xs font-medium text-muted-foreground transition-colors hover:text-primary">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a href="https://github.com/Oluwaseyieniola" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" title="GitHub" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary">
            <Github size={16} aria-hidden="true" />
          </a>
          <a href="https://linkedin.com/in/oluwaseyi-ogunjinmi-405055216/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" title="LinkedIn" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary">
            <Linkedin size={16} aria-hidden="true" />
          </a>
          <a href="mailto:eniolaoluwaseyi95@gmail.com" className="hidden rounded-full bg-primary px-4 py-2.5 text-xs font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 sm:inline-flex">
            Contact
          </a>
          <button type="button" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border lg:hidden" onClick={() => setMobileMenuOpen((open) => !open)} aria-expanded={mobileMenuOpen} aria-controls="mobile-navigation" aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}>
            {mobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav id="mobile-navigation" className="border-t border-border bg-background px-5 py-4 lg:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={() => setMobileMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-primary">
                {item.label}
              </a>
            ))}
            <a href="mailto:eniolaoluwaseyi95@gmail.com" className="rounded-lg px-3 py-3 text-sm font-medium text-primary">Get in touch</a>
          </div>
        </nav>
      )}
    </header>
  )
}

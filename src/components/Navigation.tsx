import { useState } from 'react'
import { Github, Linkedin } from 'lucide-react'

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'systems', label: 'Systems' },
  { id: 'experience', label: 'Experience' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'education', label: 'Education' },
]

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#home" className="group flex flex-col leading-tight" aria-label="Oluwaseyi Ogunjinmi, home">
          <span className="font-display text-sm font-semibold tracking-wide">Oluwaseyi Ogunjinmi</span>
          <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.15em] text-muted-foreground">Software engineer</span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="text-xs text-muted-foreground transition-colors hover:text-foreground">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/Oluwaseyieniola"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
          >
            <Github size={17} aria-hidden="true" />
          </a>
          <a
            href="https://linkedin.com/in/oluwaseyi-ogunjinmi-405055216/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
          >
            <Linkedin size={17} aria-hidden="true" />
          </a>
          <a href="mailto:eniolaoluwaseyi95@gmail.com" className="hidden rounded-full border border-border px-4 py-2 text-xs transition-colors hover:border-primary/60 hover:text-primary md:inline-flex">
            Contact
          </a>
          <button
            type="button"
            className="rounded-full border border-border px-4 py-2 text-xs lg:hidden"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav id="mobile-navigation" className="border-t border-border bg-background px-5 py-4 lg:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
            <a href="mailto:eniolaoluwaseyi95@gmail.com" className="rounded-lg px-3 py-2 text-sm text-primary">Get in touch</a>
          </div>
        </nav>
      )}
    </header>
  )
}

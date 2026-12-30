import { Navigation } from '@/components/Navigation'
import { GrainOverlay } from '@/components/GrainOverlay'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Work } from '@/components/Work'
import { Projects } from '@/components/Projects'
import { Writing } from '@/components/Writing'
import { EngineeringSystems } from '@/components/EngineeringSystems'
import { Skills } from '@/components/Skills'
import { Education } from '@/components/Education'
import { Contact } from '@/components/Contact'

export default function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <GrainOverlay />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Work />
        <Projects />
        <Writing />
        <EngineeringSystems />
        <Skills />
        <Education />
        <Contact />
      </main>
    </div>
  )
}

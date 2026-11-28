import { AboutContent } from '@/components/about-content'
import { ContactContent } from '@/components/contact-content'
import { EducationContent } from '@/components/education-content'
import { ExperienceContent } from '@/components/experience-content'
import { Hero } from '@/components/hero'
import { SkillsSection } from '@/components/skills-section'
import { StatsCounter } from '@/components/stats-counter'
import { PortfolioPageShell } from '@/components/portfolio-page-shell'
import { ProjectsContent } from '@/components/projects-content'

export default function Home() {
  return (
    <PortfolioPageShell>
      <Hero />
      <StatsCounter />
      <ProjectsContent />
      <ExperienceContent showSkills={false} showCallToAction={false} />
      <EducationContent showSkills={false} />
      <SkillsSection />
      <AboutContent showStats={false} />
      <ContactContent />
    </PortfolioPageShell>
  )
}

import { Navigation } from '@/components/navigation'
import { AnimatedBackground } from '@/components/animated-background'
import { Hero } from '@/components/hero'
import { SkillsSection } from '@/components/skills-section'
import { StatsCounter } from '@/components/stats-counter'
// import { TestimonialsSection } from '@/components/testimonials-section'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="relative">
      <AnimatedBackground />
      <Navigation />
      <Hero />
      <StatsCounter />
      <SkillsSection />
      {/* <TestimonialsSection /> */}
      <Footer />
    </main>
  )
}

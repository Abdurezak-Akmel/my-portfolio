'use client'

import { motion } from 'framer-motion'
import { ScrollReveal } from './scroll-reveal'
import { FloatingCard } from './floating-card'

const skills = [
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    color: 'from-primary to-primary/50',
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express', 'PostgreSQL', 'MySQL', 'REST APIs'],
    color: 'from-accent to-accent/50',
  },
  {
    category: 'Tools & Platforms',
    items: ['Git/GitHub', 'VS Code/Cursor', 'Vercel', 'Supabase', 'Render', 'Postman'],
    color: 'from-secondary to-secondary/50',
  },
]

export function SkillsSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              My Skills & Expertise
            </h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              A diverse toolkit of modern technologies and frameworks that I use to build exceptional digital products
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <FloatingCard delay={index * 0.1}>
                <div className={`bg-gradient-to-br ${skill.color} p-4 rounded-lg mb-4 inline-block`}>
                  <h3 className="text-white font-bold text-lg">{skill.category}</h3>
                </div>
                <div className="space-y-3">
                  {skill.items.map((item, itemIndex) => (
                    <motion.div
                      key={itemIndex}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: itemIndex * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-accent" />
                      <span className="text-foreground/80">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </FloatingCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

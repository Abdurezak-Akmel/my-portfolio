'use client'

import { motion } from 'framer-motion'
import { ScrollReveal } from './scroll-reveal'
import { FloatingCard } from './floating-card'

import { Monitor, Database, Wrench, Layout, Server, Cpu, Globe, Rocket, Sparkles } from 'lucide-react'

const skills = [
  {
    category: 'Frontend Development',
    icon: Monitor,
    items: ['React', 'React-Native', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Refined UI/UX Designer'],
    color: 'from-primary/20 via-primary/10 to-transparent',
    borderColor: 'border-primary/20',
    iconColor: 'text-primary'
  },
  {
    category: 'Backend & Database',
    icon: Database,
    items: ['Node.js', 'Express', 'Python', 'FastAPI', 'PostgreSQL', 'MySQL', 'REST APIs', 'Supabase Auth'],
    color: 'from-accent/20 via-accent/10 to-transparent',
    borderColor: 'border-accent/20',
    iconColor: 'text-accent'
  },
  {
    category: 'Tools & Ecosystem',
    icon: Wrench,
    items: ['Git/GitHub', 'VS Code/Cursor', 'Vercel', 'Postman', 'Docker Basics', 'Technical Documentation'],
    color: 'from-secondary/20 via-secondary/10 to-transparent',
    borderColor: 'border-secondary/20',
    iconColor: 'text-secondary'
  },
]

export function SkillsSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-primary/5 to-transparent blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-widest mb-4 border border-secondary/20">
              <Rocket className="w-3 h-3" />
              <span>Technical Stack</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight italic">
              Powering <span className="text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text">Modern</span> Web Apps.
            </h2>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed">
              I leverage a cutting-edge stack to build scalable, high-performance applications that deliver exceptional user experiences.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <div className={`group relative p-8 rounded-[2rem] bg-card/30 backdrop-blur-sm border ${skill.borderColor} hover:scale-[1.02] transition-all duration-500`}>
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-100 transition-opacity rounded-[2rem] -z-10`} />

                <div className="mb-8">
                  <div className={`w-14 h-14 rounded-2xl bg-muted flex items-center justify-center ${skill.iconColor} mb-4 group-hover:rotate-6 transition-transform shadow-lg`}>
                    <skill.icon size={28} />
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight">{skill.category}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, itemIndex) => (
                    <motion.span
                      key={itemIndex}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: (index * 0.1) + (itemIndex * 0.05) }}
                      className="px-4 py-1.5 rounded-full bg-background/50 border border-border/50 text-sm font-medium text-foreground/70 hover:text-foreground hover:border-primary/50 transition-colors cursor-default"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>

                {/* Corner Accent */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Sparkles className={`w-5 h-5 ${skill.iconColor}`} />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}


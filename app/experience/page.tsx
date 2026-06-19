'use client'

import { motion } from 'framer-motion'
import { Navigation } from '@/components/navigation'
import { AnimatedBackground } from '@/components/animated-background'
import { ScrollReveal } from '@/components/scroll-reveal'
import { FloatingCard } from '@/components/floating-card'
import { Footer } from '@/components/footer'
import { Briefcase, Calendar, Building2, Code2, Sparkles } from 'lucide-react'

const experience = [
  {
    id: 1,
    company: 'Information Network Security Administration (INSA)',
    position: 'Intern Software Developer',
    startYear: 'July 2025',
    endYear: 'Sep 2025',
    description: 'An internship program designed to provide candidates with the skill set by which they can produce a real world project. I was working in a team and developed a system to manage Addis Ababa Bus Transportation System.',
    techStack: ['PostgreSQL', 'Express.js', 'React', 'Node.js',],
  },
  {
    id: 2,
    company: 'Addis Mesob Digital Service Center (A-Mesob)',
    position: 'IT Support Expert',
    startYear: 'Sep 2025',
    endYear: 'Feb 2026',
    description: 'Joined A-Mesob in provision of the company for selected high scoring students. I was supposed to support the digital infrastructure of the organisation. Participated in the development of The Document and Letter Management System - a web-app to digitalize the entire documents of the organization and avoid paper work.',
    techStack: ['React.js', 'Node.js', 'Shadcn UI', 'Typescript'],
  },
  {
    id: 3,
    company: 'Freelance/Personal Web-Development Business',
    position: 'Self Employed/Freelance Software Developer',
    startYear: 'Feb 2026',
    endYear: 'Present',
    description: 'After I left A-Mesob, I decided to develop my own e-learning platform to host premium full stack web development courses. I developed and successfully deployed The HabeshaTech e-Learning website. I developed course with refined topics and curicullum. Currently, I am hosting this e-learning platform as a side business.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Tailwind CSS', 'Postman', 'AI Agents (Cursor, Windsurf, Copilot...)', "Deployment (Supabase, Render, Vercel, HaHuCloud's C-Panel)"],
  },
]

const skills = [
  'JavaScript & TypeScript',
  'React & Next.js',
  'Node.js & Express',
  'Database Design and Implementation',
  'Cloud Architecture',
  'API Development and Testing',
  'DevOps',
  'Software Documentation and SRS Outline',
  'Technical Vibe Coding',
  'Generic and Agentic AI agents'
]

export default function ExperiencePage() {
  return (
    <main className="relative min-h-screen">
      <AnimatedBackground />
      <Navigation />

      <section className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 border border-primary/20">
                <Briefcase className="w-4 h-4" />
                <span>Professional Journey</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                Work Experience
              </h1>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                My professional development and professional contributions in the tech industry.
              </p>
            </div>
          </ScrollReveal>

          {/* Experience Timeline */}
          <div className="mb-20 relative">
            {/* Center Line for desktop */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-accent/50 to-transparent transform -translate-x-1/2" />

            <div className="space-y-12">
              {experience.map((exp, index) => (
                <ScrollReveal key={exp.id} delay={index * 0.1}>
                  <div className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                    {/* Timeline Dot */}
                    <div className="absolute left-0 md:left-1/2 top-8 md:top-1/2 w-8 h-8 rounded-full bg-background border-2 border-primary flex items-center justify-center transform -translate-x-1/2 z-10 hidden md:flex">
                      <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                    </div>

                    {/* Content Card */}
                    <div className="w-full md:w-[45%]">
                      <FloatingCard>
                        <div className="relative group">
                          {/* Top accent line */}
                          <div className="absolute -top-6 -left-6 -right-6 h-1 bg-gradient-to-r from-primary to-accent opacity-50 group-hover:opacity-100 transition-opacity" />

                          <div className="flex flex-col gap-4">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div>
                                <div className="flex items-center gap-2 text-primary font-bold text-sm tracking-wider uppercase mb-1">
                                  <Building2 className="w-4 h-4" />
                                  {exp.company}
                                </div>
                                <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                                  {exp.position}
                                </h3>
                              </div>
                              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-foreground/80 text-sm font-medium">
                                <Calendar className="w-3.5 h-3.5" />
                                {exp.startYear} - {exp.endYear}
                              </div>
                            </div>

                            <p className="text-foreground/70 leading-relaxed">
                              {exp.description}
                            </p>

                            <div className="flex flex-wrap gap-2 pt-2">
                              {exp.techStack.map((tech, i) => (
                                <span
                                  key={i}
                                  className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 transition-all cursor-default"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </FloatingCard>
                    </div>

                    {/* Spacer for the other side */}
                    <div className="hidden md:block md:w-[45%]" />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Skills Section */}
          <ScrollReveal>
            <div className="mt-32">
              <div className="flex items-center justify-center gap-3 mb-8 text-center">
                <div className="h-px w-12 bg-primary/30" />
                <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent flex items-center gap-3">
                  <Code2 className="w-8 h-8 text-primary" />
                  Technical Mastery
                </h2>
                <div className="h-px w-12 bg-primary/30" />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{
                      scale: 1.05,
                      y: -5,
                      boxShadow: '0 10px 30px -15px rgba(var(--primary), 0.3)'
                    }}
                    className="group p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 text-center hover:border-primary/50 transition-all duration-300 cursor-default flex flex-col items-center gap-2"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary/30 group-hover:bg-primary transition-colors" />
                    <span className="font-medium text-foreground/80 group-hover:text-foreground transition-colors text-sm md:text-base">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="mt-20 p-8 rounded-3xl bg-gradient-to-br from-primary/10 via-accent/5 to-transparent border border-primary/20 text-center">
              <Sparkles className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse" />
              <h3 className="text-2xl font-bold mb-2">Looking for a Full-Stack Expert?</h3>
              <p className="text-foreground/70 mb-6 max-w-xl mx-auto">
                I'm currently available for interesting freelance projects or full-time opportunities.
              </p>
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-primary text-primary-foreground font-bold hover:shadow-lg hover:shadow-primary/20 transition-all"
              >
                Let's Talk
              </motion.a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  )
}


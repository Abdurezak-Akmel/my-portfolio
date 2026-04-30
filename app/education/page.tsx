'use client'

import { motion } from 'framer-motion'
import { Navigation } from '@/components/navigation'
import { AnimatedBackground } from '@/components/animated-background'
import { ScrollReveal } from '@/components/scroll-reveal'
import { FloatingCard } from '@/components/floating-card'
import { Footer } from '@/components/footer'

const education = [
  {
    id: 1,
    school: 'Addis Ababa Science and Technology University',
    degree: 'Bachelor of Science in Electrical and Computer Engineering',
    field: 'Electrical and Computer Engineering (Computer Focus)',
    startYear: 2020,
    endYear: 2025,
    description: 'Comprehensive electrical and computer engineering education focusing on computer architecture and covering algorithms, data structures, web development, and software engineering principles.',
    achievements: ['GPA: 3.54/4.0', 'Exit Exam: 80%', 'Presidential Award'],
  },
  {
    id: 2,
    school: 'FreeCodeCamp',
    degree: 'Full Stack Development Bootcamp',
    field: 'Web Development',
    startYear: 2023,
    endYear: 2024,
    description: 'Detail oriented online full-stack web development course delivered by some of the world-class developers.',
    achievements: ['Learned Javascript and fundamentals of web development', 'Translated the course into amharic and delivered to Ethiopian developers'],
  },
  {
    id: 3,
    school: 'Information Network Security Administration (INSA)',
    degree: 'Cyber Talent Developer',
    field: 'Software Development and Cyber-Security',
    startYear: 'Jul, 2025',
    endYear: 'Sep, 2025',
    description: '3-month intensive internship and mentorship program hosted by the countries leading Cyber-Security institution. Developed full-stack website to manage Addis Ababa bus transportation.',
    achievements: ['INSA Cyber Talent Program Accomplishment Certificate', 'Understand security best practices in Development'],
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
]

export default function EducationPage() {
  return (
    <main className="relative min-h-screen">
      <AnimatedBackground />
      <Navigation />

      <section className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Education & Learning
              </h1>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                My academic journey and professional development in web development and computer science
              </p>
            </div>
          </ScrollReveal>

          {/* Education Timeline */}
          <div className="mb-20">
            <div className="space-y-12">
              {education.map((edu, index) => (
                <ScrollReveal key={edu.id} delay={index * 0.1}>
                  <motion.div
                    className="relative pl-8 md:pl-0"
                  >
                    {/* Timeline line */}
                    {index !== education.length - 1 && (
                      <div className="absolute left-0 md:left-1/2 top-12 bottom-0 w-1 bg-gradient-to-b from-primary to-accent/50 md:transform md:-translate-x-1/2" />
                    )}

                    {/* Timeline dot */}
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      className="absolute left-0 md:left-1/2 top-4 w-4 h-4 rounded-full bg-gradient-to-r from-primary to-accent md:transform md:-translate-x-1/2 ring-4 ring-background"
                    />

                    {/* Content */}
                    <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:ml-auto md:pl-8' : 'md:pr-8'}`}>
                      <FloatingCard>
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-xl md:text-2xl font-bold text-foreground">
                              {edu.degree}
                            </h3>
                            <p className="text-primary font-semibold mt-1">{edu.school}</p>
                          </div>
                          <span className="text-sm text-foreground/60 whitespace-nowrap ml-4">
                            {edu.startYear} - {edu.endYear}
                          </span>
                        </div>

                        <p className="text-foreground/70 mb-4">
                          {edu.description}
                        </p>

                        {/* Achievements */}
                        <div className="space-y-2">
                          {edu.achievements.map((achievement, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: -10 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.1 }}
                              className="flex items-center gap-2 text-sm"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary to-accent flex-shrink-0" />
                              <span className="text-foreground/80">{achievement}</span>
                            </motion.div>
                          ))}
                        </div>
                      </FloatingCard>
                    </div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Skills Section */}
          <ScrollReveal>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Technical Skills
              </h2>
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
              >
                {skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="p-4 rounded-lg bg-card border border-border/50 text-center hover:border-primary/50 transition-all cursor-default"
                  >
                    <span className="font-semibold text-foreground/80">{skill}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  )
}

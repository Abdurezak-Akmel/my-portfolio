'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ExternalLink, Github } from 'lucide-react'
import { Navigation } from '@/components/navigation'
import { AnimatedBackground } from '@/components/animated-background'
import { ScrollReveal } from '@/components/scroll-reveal'
import { FloatingCard } from '@/components/floating-card'
import { Footer } from '@/components/footer'

const projects = [
  {
    id: 1,
    title: 'Tutorial Management System',
    description: 'A fully functional website used to manage online freemium and premium courses. Implements Role_Based Access Control (RBAC) with admin, user and guest roles. The tech stack used is the PERN stack.',
    technologies: ['React.js', 'Typescript', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL'],
    image: '/Hanesha_Tech_Hero.png',
    github: 'https://github.com/Abdurezak-Akmel/tms-frontend.git',
    live: 'https://habeshasoftwaretech.com/',
  },
  {
    id: 2,
    title: 'The Note Store Website Project',
    description: 'A website build for teaching students software architecture and design. Has role-based access control with admin and user roles. Users make CRUD operations on notes and admins manage the system',
    technologies: ['React', 'Context API', 'Typescript', 'Node.js', 'Express.js', 'PostgreSQL', 'Supabase', 'Render', 'Vercel'],
    image: '/The_Note_Store_Website.png',
    github: 'https://github.com/Abdurezak-Akmel/The-Note-Store-App-Frontend.git',
    live: 'https://the-note-store-app-frontend.vercel.app/',
  },
  {
    id: 3,
    title: 'Personal Portfolio Website',
    description: 'Modern chat application with real-time messaging, user authentication, and beautiful UI animations.',
    technologies: ['React', 'Firebase', 'Framer Motion', 'Tailwind CSS'],
    image: '/Portfolio_Website.png',
    github: 'https://github.com/Abdurezak-Akmel/my-portfolio.git',
    live: '#',
  },
]

export default function ProjectsPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  return (
    <main className="relative min-h-screen">
      <AnimatedBackground />
      <Navigation />

      <section className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Featured Projects
              </h1>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                A showcase of my most recent and exciting projects that demonstrate my skills and creativity
              </p>
            </div>
          </ScrollReveal>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projects.map((project, index) => (
              <ScrollReveal key={project.id} delay={index * 0.05}>
                <FloatingCard delay={index * 0.05} className="h-full flex flex-col">
                  {/* Project Image */}
                  <div
                    className="h-48 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden group"
                    style={{
                      backgroundImage: `url(${project.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3"
                    >
                      <motion.a
                        href={project.github}
                        whileHover={{ scale: 1.1 }}
                        className="p-3 bg-white/10 backdrop-blur-sm rounded-lg text-white hover:bg-white/20 transition-colors"
                      >
                        <Github size={20} />
                      </motion.a>
                      <motion.a
                        href={project.live}
                        whileHover={{ scale: 1.1 }}
                        className="p-3 bg-white/10 backdrop-blur-sm rounded-lg text-white hover:bg-white/20 transition-colors"
                      >
                        <ExternalLink size={20} />
                      </motion.a>
                    </motion.div>
                  </div>

                  {/* Project Info */}
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-foreground/70 text-sm mb-4 flex-grow">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <motion.div
                    className="flex gap-2 mt-auto"
                    whileHover={{ gap: 8 }}
                  >
                    <motion.a
                      href={project.github}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 py-2 px-4 rounded-lg bg-muted hover:bg-muted/80 text-center font-medium transition-colors text-sm"
                    >
                      Code
                    </motion.a>
                    <motion.a
                      href={project.live}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 py-2 px-4 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-center font-medium transition-colors text-sm"
                    >
                      Live
                    </motion.a>
                  </motion.div>
                </FloatingCard>
              </ScrollReveal>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

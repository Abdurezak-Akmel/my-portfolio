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
    title: 'E-Commerce Platform',
    description: 'A fully functional e-commerce platform with payment integration, product management, and real-time inventory tracking.',
    technologies: ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind CSS'],
    image: 'linear-gradient(135deg, from-primary/20 to-accent/20)',
    github: '#',
    live: '#',
  },
  {
    id: 2,
    title: 'Real-time Chat Application',
    description: 'Modern chat application with real-time messaging, user authentication, and beautiful UI animations.',
    technologies: ['React', 'Firebase', 'Framer Motion', 'Tailwind CSS'],
    image: 'linear-gradient(135deg, from-accent/20 to-secondary/20)',
    github: '#',
    live: '#',
  },
  {
    id: 3,
    title: 'Project Management Tool',
    description: 'Collaborative project management tool with drag-and-drop boards, team collaboration, and task automation.',
    technologies: ['Next.js', 'MongoDB', 'Socket.io', 'TypeScript'],
    image: 'linear-gradient(135deg, from-secondary/20 to-primary/20)',
    github: '#',
    live: '#',
  },
  {
    id: 4,
    title: 'Analytics Dashboard',
    description: 'Data visualization dashboard with interactive charts, real-time data updates, and comprehensive analytics.',
    technologies: ['React', 'Recharts', 'D3.js', 'Node.js'],
    image: 'linear-gradient(135deg, from-primary/20 to-secondary/20)',
    github: '#',
    live: '#',
  },
  {
    id: 5,
    title: 'Content Management System',
    description: 'Headless CMS with flexible content modeling, rich text editing, and multi-language support.',
    technologies: ['Next.js', 'Sanity', 'GraphQL', 'React Query'],
    image: 'linear-gradient(135deg, from-accent/20 to-primary/20)',
    github: '#',
    live: '#',
  },
  {
    id: 6,
    title: 'AI-Powered Image Editor',
    description: 'Web-based image editor with AI-powered features like background removal and smart filters.',
    technologies: ['React', 'Canvas API', 'TensorFlow.js', 'AWS'],
    image: 'linear-gradient(135deg, from-secondary/20 to-accent/20)',
    github: '#',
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
                    style={{ background: project.image }}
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

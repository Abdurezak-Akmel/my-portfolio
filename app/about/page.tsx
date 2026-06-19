'use client'

import { motion } from 'framer-motion'
import { Navigation } from '@/components/navigation'
import { AnimatedBackground } from '@/components/animated-background'
import { ScrollReveal } from '@/components/scroll-reveal'
import { FloatingCard } from '@/components/floating-card'
import { Footer } from '@/components/footer'
import { Code2, Zap, Heart, Target } from 'lucide-react'

const values = [
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'I believe in writing maintainable, scalable code that follows best practices and industry standards.',
  },
  {
    icon: Zap,
    title: 'Performance',
    description: 'Building fast, optimized applications that provide excellent user experience across all devices.',
  },
  {
    icon: Heart,
    title: 'User-Centric',
    description: 'Creating intuitive interfaces and delightful experiences that users love to interact with.',
  },
  {
    icon: Target,
    title: 'Problem Solving',
    description: 'Tackling complex challenges with creative solutions and continuous learning mindset.',
  },
]

export default function AboutPage() {
  return (
    <main className="relative min-h-screen">
      <AnimatedBackground />
      <Navigation />

      <section className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 items-center">
            <ScrollReveal>
              <div>
                <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  About Me
                </h1>
                <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
                  I&apos;m a full-stack developer with a passion for creating beautiful, functional web applications. With a background in computer engineering and passion for software development, I specialize in building modern, performant solutions using the latest technologies.
                </p>
                <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
                  My journey in web development started with a curiosity about how C++ code worked behind the seen - it was the first language I learnt a bit. Since then, I&apos;ve evolved into a skilled developer who combines technical expertise with creative problem-solving to deliver exceptional results.
                </p>
                <p className="text-lg text-foreground/70 leading-relaxed">
                  When I&apos;m not coding, you can find me exploring new technologies, delivering coding lectures and sharing knowledge, or building projects that serve a big community.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <motion.div
                className="relative"
                animate={{
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <div className="relative w-64 h-64 md:w-96 md:h-96 mx-auto">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-accent/30 rounded-full blur-2xl" />
                  <div className="relative w-full h-full rounded-full bg-gradient-to-br from-primary/20 to-accent/20 border-2 border-primary/30 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                        Endless
                      </div>
                      <div className="text-foreground/70">Curiosity</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          </div>

          {/* Values Section */}
          <ScrollReveal className="mb-20">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                My Core Values
              </h2>
              <p className="text-foreground/70 max-w-2xl mx-auto">
                These principles guide my work and help me create meaningful digital experiences
              </p>
            </div>
          </ScrollReveal>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
          >
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <ScrollReveal key={index} delay={index * 0.1}>
                  <FloatingCard delay={index * 0.1}>
                    <motion.div
                      className="mb-4 inline-block"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                    >
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Icon size={28} className="text-primary" />
                      </div>
                    </motion.div>
                    <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                    <p className="text-foreground/70">{value.description}</p>
                  </FloatingCard>
                </ScrollReveal>
              )
            })}
          </motion.div>

          {/* Stats Section */}
          <ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { number: '4+', label: 'Projects Completed' },
                { number: '150+', label: 'Students Mentoring' },
                { number: 'Great', label: 'attention to details' },
                { number: 'Focus', label: 'on professionalism.' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-xl bg-card border border-border/50 text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-foreground/70">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  )
}

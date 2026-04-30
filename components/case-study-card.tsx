'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

interface CaseStudyCardProps {
  title: string
  company: string
  role: string
  description: string
  results: string[]
  technologies: string[]
  image?: string
  delay?: number
}

export function CaseStudyCard({
  title,
  company,
  role,
  description,
  results,
  technologies,
  delay = 0,
}: CaseStudyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -10 }}
      className="group cursor-pointer"
    >
      <div className="relative p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 h-full flex flex-col">
        {/* Background gradient effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="relative z-10 flex-grow">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-primary font-semibold mb-1">{company}</p>
              <h3 className="text-2xl font-bold text-foreground">{title}</h3>
              <p className="text-foreground/60 text-sm mt-1">{role}</p>
            </div>
          </div>

          <p className="text-foreground/70 mb-6 leading-relaxed">
            {description}
          </p>

          {/* Results */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-foreground mb-3">Key Results</h4>
            <div className="space-y-2">
              {results.map((result, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-2 text-sm text-foreground/80"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary to-accent flex-shrink-0" />
                  {result}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech, i) => (
              <span
                key={i}
                className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          className="relative z-10 mt-6 flex items-center gap-2 text-primary font-semibold group/link"
          whileHover={{ gap: 8 }}
        >
          <span>View Case Study</span>
          <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
        </motion.div>
      </div>
    </motion.div>
  )
}

'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'

interface Skill {
  name: string
  level: number // 0-100
  category: string
}

interface SkillsShowcaseProps {
  skills: Skill[]
  delay?: number
}

export function SkillsShowcase({ skills, delay = 0 }: SkillsShowcaseProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const [displayLevels, setDisplayLevels] = useState<Record<string, number>>({})

  useEffect(() => {
    if (!inView) return

    skills.forEach((skill) => {
      const interval = setInterval(() => {
        setDisplayLevels((prev) => ({
          ...prev,
          [skill.name]: Math.min((prev[skill.name] || 0) + 2, skill.level),
        }))
      }, 20)

      return () => clearInterval(interval)
    })
  }, [inView, skills])

  const categories = Array.from(new Set(skills.map((s) => s.category)))

  return (
    <div ref={ref} className="space-y-12">
      {categories.map((category) => {
        const categorySkills = skills.filter((s) => s.category === category)
        return (
          <motion.div
            key={category}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay }}
          >
            <h3 className="text-lg font-semibold text-foreground mb-6">
              {category}
            </h3>
            <div className="space-y-4">
              {categorySkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ delay: delay + index * 0.1 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground/80">
                      {skill.name}
                    </span>
                    <span className="text-xs text-foreground/60">
                      {displayLevels[skill.name] || 0}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${displayLevels[skill.name] || 0}%` } : { width: 0 }}
                      transition={{ duration: 1.5, delay: delay + index * 0.05 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}

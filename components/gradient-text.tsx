'use client'

import { motion } from 'framer-motion'

interface GradientTextProps {
  children: string
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span'
}

export function GradientText({ children, className = '', as: Component = 'h1' }: GradientTextProps) {
  const characters = children.split('')

  return (
    <Component className={`relative ${className}`}>
      {characters.map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: i * 0.05,
          }}
          className="inline-block bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent"
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </Component>
  )
}

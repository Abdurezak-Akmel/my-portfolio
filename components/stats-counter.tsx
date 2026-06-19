'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

interface StatProps {
  end: number
  label: string
  suffix?: string
  duration?: number
}

function AnimatedStat({ end, label, suffix = '', duration = 2 }: StatProps) {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 })
  const countRef = useRef(0)

  useEffect(() => {
    if (!inView) return

    const increment = end / (duration * 60)
    const interval = setInterval(() => {
      countRef.current += increment
      if (countRef.current >= end) {
        setCount(end)
        clearInterval(interval)
      } else {
        setCount(Math.floor(countRef.current))
      }
    }, 16.67)

    return () => clearInterval(interval)
  }, [inView, end, duration])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
      transition={{ duration: 0.5 }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text mb-2">
        {count}{suffix}
      </div>
      <p className="text-foreground/60">{label}</p>
    </motion.div>
  )
}

export function StatsCounter() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <AnimatedStat end={200} label="Students Thought" suffix="+" />
          <AnimatedStat end={1} label="Year of Professional Experience" suffix="" />
          <AnimatedStat end={3} label="Programming Courses Delivered" suffix="+" />
          <AnimatedStat end={70} label="Satisfaction Rate" suffix="%" />
        </motion.div>
      </div>
    </section>
  )
}

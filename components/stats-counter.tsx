'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Users, Briefcase, GraduationCap, Heart, Sparkles } from 'lucide-react'

interface StatProps {
  end: number
  label: string
  suffix?: string
  duration?: number
  icon: any
  delay?: number
}

function AnimatedStat({ end, label, suffix = '', duration = 2, icon: Icon, delay = 0 }: StatProps) {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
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
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group relative p-8 rounded-3xl bg-card/40 backdrop-blur-md border border-border/50 hover:border-primary/50 transition-all duration-500 overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.1] transition-opacity">
        <Icon size={120} />
      </div>
      
      <div className="relative z-10 flex flex-col items-center">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
          <Icon size={24} />
        </div>
        
        <div className="text-4xl md:text-5xl font-black mb-2 tracking-tight">
          <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            {count}
          </span>
          <span className="text-primary">{suffix}</span>
        </div>
        
        <p className="text-sm font-bold text-foreground/50 uppercase tracking-widest text-center">
          {label}
        </p>
      </div>
    </motion.div>
  )
}

export function StatsCounter() {
  return (
    <section className="py-24 relative overflow-hidden bg-background/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatedStat 
            icon={Users} 
            end={200} 
            label="Students Mentored" 
            suffix="+" 
            delay={0.1}
          />
          <AnimatedStat 
            icon={Briefcase} 
            end={1} 
            label="Year Experience" 
            suffix="" 
            delay={0.2}
          />
          <AnimatedStat 
            icon={GraduationCap} 
            end={3} 
            label="Tech Courses" 
            suffix="+" 
            delay={0.3}
          />
          <AnimatedStat 
            icon={Heart} 
            end={100} 
            label="Passion Rate" 
            suffix="%" 
            delay={0.4}
          />
        </div>
      </div>
    </section>
  )
}

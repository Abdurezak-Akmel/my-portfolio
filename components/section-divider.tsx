'use client'

import { motion } from 'framer-motion'

export function SectionDivider() {
  return (
    <div className="relative h-20 flex items-center justify-center overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-50"
        animate={{
          backgroundPosition: ['0% 0%', '100% 0%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      <div className="relative z-10 flex items-center gap-4">
        <motion.div
          className="w-12 h-px bg-gradient-to-r from-transparent to-primary"
          animate={{ width: [0, 48] }}
          transition={{ duration: 1, delay: 0 }}
        />
        <motion.div
          className="w-2 h-2 rounded-full bg-primary"
          animate={{ scale: [1, 1.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.div
          className="w-12 h-px bg-gradient-to-l from-transparent to-primary"
          animate={{ width: [0, 48] }}
          transition={{ duration: 1, delay: 0 }}
        />
      </div>
    </div>
  )
}

'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

export function Hero() {
  return (
    <section id="home" className="relative h-[56.25vw] min-h-[320px] max-h-[900px] scroll-mt-24 overflow-hidden bg-[#07152f]">
      <motion.div
        initial={{ opacity: 0, scale: 1.02 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src="/landing/portfolio-landing.png"
          alt="Abdurezak Akmel, Full Stack Software Engineer"
          fill
          priority
          sizes="100vw"
          className="object-contain md:object-cover"
        />
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span className="hidden sm:block text-[10px] uppercase tracking-[0.3em] font-bold text-white/50">Explore</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/60 to-transparent" />
      </motion.div>
    </section>
  )
}


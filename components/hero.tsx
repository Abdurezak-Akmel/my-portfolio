'use client'

import { motion, Variants } from 'framer-motion'
import { ArrowRight, Github, Linkedin, Twitter, Mail, Code2, Rocket, Brain, Sparkles } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  const imageVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -5 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  return (
    <section className="min-h-screen flex items-center justify-center relative pt-20 pb-12 overflow-hidden bg-background">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Animated grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.05]" />

        {/* Glowing Blobs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -40, 0],
            y: [0, 60, 0]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] bg-accent/20 rounded-full blur-[140px]"
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30%] h-[30%] bg-secondary/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-left"
          >
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-semibold mb-6 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Available for new projects
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="mb-6">
              <h1 className="text-5xl md:text-7xl font-extrabold mb-4 leading-[1.1] tracking-tight">
                Crafting <span className="text-transparent bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text">Digital Experiences</span> with Precision.
              </h1>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-foreground/70 mb-8 max-w-xl leading-relaxed"
            >
              Hi, I'm <span className="text-foreground font-bold italic underline decoration-primary/50 underline-offset-4">Abdurezak</span>. I build high-performance, visually stunning full-stack applications that push the boundaries of the modern web.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 items-center mb-10"
            >
              <Link
                href="/projects"
                className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-foreground text-background font-bold overflow-hidden transition-all hover:scale-105 active:scale-95"
              >
                <span className="relative z-10">Explore My Work</span>
                <ArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform" size={20} />
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-border bg-background/50 backdrop-blur-md text-foreground font-bold hover:bg-secondary/10 transition-all hover:scale-105 active:scale-95 hover:border-primary/50"
              >
                Hire Me
              </Link>
            </motion.div>

            {/* Social Links & Stats */}
            <motion.div variants={itemVariants} className="flex items-center gap-8 border-t border-border/50 pt-10">

              <div className="h-8 w-px bg-border/50 hidden sm:block" />

              <div className="hidden sm:flex gap-8">
                <div>
                  <div className="text-2xl font-bold">4+</div>
                  <div className="text-xs text-foreground/50 uppercase tracking-widest font-semibold">Projects</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">1</div>
                  <div className="text-xs text-foreground/50 uppercase tracking-widest font-semibold">Year Exp.</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Visual Content */}
          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            className="relative h-[500px] hidden lg:flex items-center justify-center"
          >
            {/* Main Visual */}
            <div className="relative w-full h-full max-w-[500px]">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-accent/30 rounded-3xl blur-[80px] animate-pulse" />
              <div className="relative z-10 w-full h-full rounded-3xl overflow-hidden border border-border shadow-2xl">
                <Image
                  src="/profile_pic.jpg"
                  alt="Creative Developer Illustration"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Floating Floating Tech Cards */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 p-4 rounded-2xl bg-card/80 backdrop-blur-xl border border-primary/20 shadow-xl z-20 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Code2 size={24} />
                </div>
                <div>
                  <div className="text-xs text-foreground/50 leading-none">Clean</div>
                  <div className="text-sm font-bold">Code Architect</div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-6 -left-6 p-4 rounded-2xl bg-card/80 backdrop-blur-xl border border-accent/20 shadow-xl z-20 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                  <Sparkles size={24} />
                </div>
                <div>
                  <div className="text-xs text-foreground/50 leading-none">Scalable</div>
                  <div className="text-sm font-bold">Performance</div>
                </div>
              </motion.div>

              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 -right-10 p-3 rounded-xl bg-secondary/80 backdrop-blur-md border border-secondary/20 shadow-lg z-20"
              >
                <Brain className="text-secondary" size={24} />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 cursor-pointer"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-foreground/30">Explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary via-accent to-transparent" />
      </motion.div>
    </section>
  )
}


'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Github, Linkedin, Mail, Target, Twitter } from 'lucide-react'

export function Footer() {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/Abdurezak-Akmel', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/abdurezak-surur-039a45348/', label: 'LinkedIn'},
    { icon: Mail, href: 'mailto:abduakmel16@gmail.com', label: 'Email'},
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
    },
  }

  return (
    <footer className="relative border-t border-border/50 bg-card/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center gap-8"
        >
          {/* Social Links */}
          <motion.div className="flex gap-6">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <motion.a
                  key={social.label}
                  variants={itemVariants}
                  href={social.href}
                  aria-label={social.label}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 rounded-lg bg-muted hover:bg-primary/10 hover:text-primary transition-colors duration-300"
                >
                  <Icon size={24} />
                </motion.a>
              )
            })}
          </motion.div>

          {/* Footer Text */}
          <motion.div
            variants={itemVariants}
            className="text-center space-y-2"
          >
            <p className="text-foreground/70">
              Crafted with passion and modern web technologies
            </p>
            <p className="text-sm text-foreground/50">
              &copy; {new Date().getFullYear()} 
            </p>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  )
}

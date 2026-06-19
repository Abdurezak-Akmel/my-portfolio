'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { motion } from 'framer-motion'

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const { theme, setTheme } = useTheme()

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/projects', label: 'Projects' },
    { href: '/education', label: 'Education' },
    { href: '/experience', label: 'Experience' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <div className="fixed top-6 w-full z-50 px-4 flex justify-center pointer-events-none">
      <nav className="max-w-4xl w-full backdrop-blur-xl bg-background/60 border border-border/50 rounded-full shadow-2xl pointer-events-auto overflow-hidden">
        <div className="px-6 md:px-8">
          <div className="flex justify-between items-center h-14 md:h-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-shrink-0"
            >
              <Link href="/" className="text-xl md:text-2xl font-black bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent hover:scale-105 transition-transform inline-block">
                ABDUREZAK.
              </Link>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-4 py-2 text-foreground/60 hover:text-foreground transition-all duration-300 text-sm font-bold relative group"
                >
                  <span className="relative z-10">{item.label}</span>
                  <span className="absolute inset-0 bg-secondary/10 rounded-full scale-0 group-hover:scale-100 transition-transform -z-0" />
                </Link>
              ))}

              <div className="w-px h-6 bg-border/50 mx-2" />

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2.5 hover:bg-secondary/10 rounded-full transition-colors text-foreground/70"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </motion.button>
            </div>

            {/* Mobile Navigation Button */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 hover:bg-secondary/10 rounded-full transition-colors text-foreground/70"
              >
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 hover:bg-secondary/10 rounded-full transition-colors text-foreground/70"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <motion.div
            initial={false}
            animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
            className="md:hidden overflow-hidden"
          >
            <div className="pb-6 pt-2 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-4 py-3 text-foreground/60 hover:text-foreground hover:bg-secondary/10 rounded-2xl transition-all font-bold text-lg"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </nav>
    </div>
  )
}


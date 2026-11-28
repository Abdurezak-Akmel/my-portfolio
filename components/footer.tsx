'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Github, Linkedin, Mail, Twitter, ChevronRight, Phone, MapPin } from 'lucide-react'

export function Footer() {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/Abdurezak-Akmel', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/abdurezak-surur-039a45348/', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:abduakmel16@gmail.com', label: 'Email' },
  ]

  const quickLinks = [
    { name: 'Home', href: '/#home' },
    { name: 'Projects', href: '/#projects' },
    { name: 'Experience', href: '/#experience' },
    { name: 'Education', href: '/#education' },
    { name: 'Contact', href: '/#contact' },
  ]

  return (
    <footer className="relative border-t border-border/50 bg-background/50 backdrop-blur-xl pt-20 pb-10 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] select-none text-[20vw] font-black text-foreground flex items-center justify-center -z-10 bg-clip-text text-transparent bg-gradient-to-b from-foreground to-transparent">
        ABDUREZAK
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

          {/* Brand/About */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="inline-block text-2xl font-black tracking-tighter mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              ABDUREZAK.DEV
            </Link>
            <p className="text-foreground/60 leading-relaxed max-w-sm mb-6">
              Passionate full-stack developer dedicated to building impactful digital products. Let's create something extraordinary together.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, color: 'var(--primary)' }}
                  className="p-3 rounded-xl bg-card border border-border/50 hover:border-primary/50 transition-all shadow-sm"
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <Link href={link.href} className="group flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors">
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-foreground/60">
                <MapPin size={20} className="text-primary mt-0.5 shrink-0" />
                <span>Addis Ababa, Ethiopia</span>
              </li>
              <li className="flex items-center gap-3 text-foreground/60">
                <Mail size={20} className="text-primary shrink-0" />
                <a href="mailto:abduakmel16@gmail.com" className="hover:text-primary transition-colors">abduakmel16@gmail.com</a>
              </li>
              <li className="flex items-center gap-3 text-foreground/60">
                <Phone size={20} className="text-primary shrink-0" />
                <span>+251 95 537 0783</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-foreground/50">
            &copy; {new Date().getFullYear()} Abdurezak Akmel Surur. Wishing you a great day!
          </p>
        </div>
      </div>
    </footer>
  )
}


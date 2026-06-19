'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { AnimatedBackground } from '@/components/animated-background'
import { ScrollReveal } from '@/components/scroll-reveal'
import { Footer } from '@/components/footer'
import { Mail, Phone, MapPin, Send, MessageSquare, Linkedin, Github, ExternalLink, Sparkles, Zap, Clock, Globe } from 'lucide-react'

const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: 'abduakmel16@gmail.com',
    href: 'mailto:abduakmel16@gmail.com',
    description: 'Best for standard inquiries and project proposals.',
    color: 'from-primary/20 via-primary/10 to-transparent',
    iconColor: 'text-primary'
  },
  {
    icon: Phone,
    label: 'Phone / WhatsApp',
    value: '+251 955 370 783',
    href: 'tel:+251955370783',
    description: 'Instant communication for urgent matters.',
    color: 'from-accent/20 via-accent/10 to-transparent',
    iconColor: 'text-accent'
  },
  {
    icon: MessageSquare,
    label: 'Social Presence',
    value: '@Abdurezak',
    href: 'https://www.linkedin.com/in/abdurezak-surur-039a45348/',
    description: 'Connect with me on professional networks.',
    color: 'from-secondary/20 via-secondary/10 to-transparent',
    iconColor: 'text-secondary'
  },
]

const socialLinks = [
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/abdurezak-surur-039a45348/', color: 'hover:text-blue-500' },
  { icon: Github, label: 'GitHub', href: 'https://github.com/Abdurezak-Akmel', color: 'hover:text-gray-400' },
]

export default function ContactPage() {
  return (
    <main className="relative min-h-screen">
      <AnimatedBackground />
      <Navigation />

      <section className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-4 border border-primary/20">
                <Sparkles className="w-3 h-3" />
                <span>Open for Collaboration</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent italic">
                Let's Build The <span className="text-transparent bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text">Future.</span>
              </h1>
              <p className="text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed">
                Whether you have a specific project in mind or just want to explore possibilities, I'm just a single signal away.
              </p>
            </div>
          </ScrollReveal>

          {/* Availability & Status Bar */}
          <ScrollReveal>
            <div className="max-w-4xl mx-auto mb-16 p-6 rounded-3xl bg-card/30 backdrop-blur-md border border-border/50 flex flex-wrap items-center justify-center gap-8 md:gap-16">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-ping absolute" />
                  <div className="w-3 h-3 bg-green-500 rounded-full relative" />
                </div>
                <span className="text-sm font-bold uppercase tracking-widest text-foreground/70">Available Now</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary" />
                <span className="text-sm font-bold uppercase tracking-widest text-foreground/70">Reply: &lt; 24h</span>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-accent" />
                <span className="text-sm font-bold uppercase tracking-widest text-foreground/70">UTC +3</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Direct Signals Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {contactMethods.map((method, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.a
                  href={method.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5 }}
                  className="group relative p-10 rounded-[2.5rem] bg-card/20 backdrop-blur-xl border border-border/50 overflow-hidden hover:border-primary/40 transition-all duration-500 block h-full shadow-2xl shadow-black/20"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${method.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />

                  <div className={`w-16 h-16 rounded-2xl bg-muted/50 flex items-center justify-center ${method.iconColor} mb-8 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                    <method.icon size={32} />
                  </div>

                  <h3 className="text-2xl font-black mb-2 tracking-tight group-hover:text-primary transition-colors italic">
                    {method.label}
                  </h3>
                  <p className="text-foreground/50 text-sm leading-relaxed mb-6">
                    {method.description}
                  </p>

                  <div className="text-lg font-bold text-foreground/90 flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                    {method.value}
                    <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </motion.a>
              </ScrollReveal>
            ))}
          </div>

          {/* Social Connectivity */}
          <ScrollReveal>
            <div className="max-w-3xl mx-auto">
              <div className="flex flex-col items-center">
                <p className="text-sm font-black uppercase tracking-[0.3em] text-foreground/30 mb-8 italic">
                  Establish Connection Through
                </p>
                <div className="flex gap-10">
                  {socialLinks.map((social, idx) => (
                    <motion.a
                      key={idx}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      className={`text-foreground/40 ${social.color} transition-all duration-300 flex flex-col items-center gap-2`}
                    >
                      <social.icon size={32} />
                      <span className="text-[10px] font-black uppercase tracking-widest">{social.label}</span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Decorative Bottom Tag */}
          <ScrollReveal delay={0.4}>
            <div className="mt-32 text-center">
              <div className="inline-block p-12 rounded-[3.5rem] bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 backdrop-blur-sm relative group overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,var(--primary)_0%,transparent_70%)] opacity-0 group-hover:opacity-10 transition-opacity duration-1000" />
                <Zap className="w-12 h-12 text-primary mx-auto mb-6 group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500" />
                <h3 className="text-3xl font-black italic mb-4">No Form, No Friction.</h3>
                <p className="text-foreground/60 max-w-sm mx-auto">
                  Life is too short for long forms. Pick your favorite channel and let's start the conversation instantly.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  )
}


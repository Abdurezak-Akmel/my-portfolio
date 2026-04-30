'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO, TechStartup Inc',
    content: 'Exceptional developer who brought our vision to life. The attention to detail and commitment to quality was outstanding.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Product Manager, Digital Agency',
    content: 'Working with this developer was a game-changer. Fast delivery, excellent communication, and amazing technical skills.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Founder, Creative Studio',
    content: 'Professional, reliable, and incredibly talented. Delivered exactly what we needed and exceeded our expectations.',
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              What Clients Say
            </h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              Testimonials from satisfied clients who have experienced the quality of my work
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300"
              >
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Star size={16} className="fill-secondary text-secondary" />
                    </motion.div>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-foreground/80 mb-6 leading-relaxed italic">
                  &quot;{testimonial.content}&quot;
                </p>

                {/* Author */}
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-foreground/60">{testimonial.role}</p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, Tag, ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface BlogPostCardProps {
  title: string
  excerpt: string
  date: string
  readTime: number
  category: string
  slug: string
  image?: string
  delay?: number
}

export function BlogPostCard({
  title,
  excerpt,
  date,
  readTime,
  category,
  slug,
  delay = 0,
}: BlogPostCardProps) {
  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -5 }}
      className="group"
    >
      <Link href={`/blog/${slug}`}>
        <div className="relative p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 h-full flex flex-col cursor-pointer">
          {/* Background gradient effect */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <div className="relative z-10 flex-grow">
            {/* Category Badge */}
            <div className="mb-4 flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                <Tag size={12} />
                {category}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
              {title}
            </h3>

            {/* Excerpt */}
            <p className="text-foreground/70 text-sm mb-6 leading-relaxed line-clamp-3">
              {excerpt}
            </p>
          </div>

          {/* Meta Information */}
          <div className="relative z-10 flex flex-wrap items-center gap-4 text-xs text-foreground/60 mb-4">
            <div className="flex items-center gap-1">
              <Calendar size={14} />
              <span>{formattedDate}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock size={14} />
              <span>{readTime} min read</span>
            </div>
          </div>

          {/* CTA */}
          <motion.div
            className="relative z-10 flex items-center gap-2 text-primary font-semibold group/link"
            whileHover={{ gap: 8 }}
          >
            <span>Read Article</span>
            <ArrowRight
              size={16}
              className="group-hover/link:translate-x-1 transition-transform"
            />
          </motion.div>
        </div>
      </Link>
    </motion.div>
  )
}

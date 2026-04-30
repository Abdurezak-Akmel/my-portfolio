# Portfolio Components Reference

A complete guide to all components used in the portfolio and how to use them.

## Layout Components

### Navigation
**File**: `components/navigation.tsx`

Main navigation bar with mobile menu and theme toggle.

**Features**:
- Sticky header with backdrop blur
- Mobile-responsive hamburger menu
- Theme switcher (light/dark)
- Active link detection
- Animated menu transitions

**Usage**:
```tsx
import { Navigation } from '@/components/navigation'

export default function Page() {
  return (
    <>
      <Navigation />
      {/* Page content */}
    </>
  )
}
```

### Footer
**File**: `components/footer.tsx`

Footer with social links and information.

**Features**:
- Animated social icons
- Company information
- Copyright notice
- Hover effects
- Responsive layout

**Usage**:
```tsx
import { Footer } from '@/components/footer'

export default function Page() {
  return (
    <>
      {/* Page content */}
      <Footer />
    </>
  )
}
```

---

## Content Components

### Hero
**File**: `components/hero.tsx`

Main hero section with headline and CTA.

**Features**:
- Gradient text animation
- Call-to-action buttons
- Stats showcase
- Scroll indicator
- Grid background

**Usage**:
```tsx
import { Hero } from '@/components/hero'

export default function Home() {
  return <Hero />
}
```

### Skills Section
**File**: `components/skills-section.tsx`

Showcase of skills grouped by category.

**Features**:
- Three-column layout
- Floating card animation
- Skill list with dot indicators
- Scroll-triggered reveals

**Usage**:
```tsx
import { SkillsSection } from '@/components/skills-section'

export default function Home() {
  return <SkillsSection />
}
```

### Stats Counter
**File**: `components/stats-counter.tsx`

Animated number counters for key metrics.

**Features**:
- Auto-incrementing counters
- Scroll-triggered animation
- Custom duration
- Suffix support (%, +, etc.)

**Usage**:
```tsx
import { StatsCounter } from '@/components/stats-counter'

export default function Home() {
  return <StatsCounter />
}
```

### Testimonials Section
**File**: `components/testimonials-section.tsx`

Client testimonials showcase.

**Features**:
- Star ratings
- Animated icons
- Scroll reveals
- Quote styling
- Author information

**Usage**:
```tsx
import { TestimonialsSection } from '@/components/testimonials-section'

export default function Home() {
  return <TestimonialsSection />
}
```

---

## Card Components

### Floating Card
**File**: `components/floating-card.tsx`

Reusable card with hover animations.

**Props**:
```tsx
interface FloatingCardProps {
  children: ReactNode
  delay?: number        // Animation delay in seconds
  className?: string    // Additional CSS classes
}
```

**Usage**:
```tsx
import { FloatingCard } from '@/components/floating-card'

<FloatingCard delay={0.1}>
  <h3>Card Title</h3>
  <p>Card content</p>
</FloatingCard>
```

**Features**:
- Hover lift effect
- Customizable delay
- Border animations
- Shadow effects

### Case Study Card
**File**: `components/case-study-card.tsx`

Card for showcasing project case studies.

**Props**:
```tsx
interface CaseStudyCardProps {
  title: string
  company: string
  role: string
  description: string
  results: string[]
  technologies: string[]
  image?: string
  delay?: number
}
```

**Usage**:
```tsx
import { CaseStudyCard } from '@/components/case-study-card'

<CaseStudyCard
  title="E-Commerce Platform"
  company="Tech Corp"
  role="Lead Developer"
  description="Built a scalable e-commerce platform..."
  results={["30% performance improvement", "50% cost reduction"]}
  technologies={["React", "Node.js", "PostgreSQL"]}
  delay={0.1}
/>
```

**Features**:
- Gradient background on hover
- Key results list
- Technology tags
- View Case Study CTA

### Blog Post Card
**File**: `components/blog-post-card.tsx`

Card for blog posts and articles.

**Props**:
```tsx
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
```

**Usage**:
```tsx
import { BlogPostCard } from '@/components/blog-post-card'

<BlogPostCard
  title="Getting Started with Next.js"
  excerpt="Learn how to build amazing applications with Next.js..."
  date="2024-01-15"
  readTime={5}
  category="Tutorial"
  slug="getting-started-nextjs"
  delay={0.1}
/>
```

**Features**:
- Category badge
- Read time estimate
- Publication date
- Line-clamped excerpt
- Read Article CTA

---

## Animation Components

### Scroll Reveal
**File**: `components/scroll-reveal.tsx`

Trigger animations when element enters viewport.

**Props**:
```tsx
interface ScrollRevealProps {
  children: ReactNode
  className?: string
  delay?: number  // Additional delay in seconds
}
```

**Usage**:
```tsx
import { ScrollReveal } from '@/components/scroll-reveal'

<ScrollReveal delay={0.2}>
  <h2>This will animate on scroll</h2>
</ScrollReveal>
```

**Features**:
- Trigger once behavior
- Customizable threshold
- Fade and slide animation
- Smooth easing

### Gradient Text
**File**: `components/gradient-text.tsx`

Text with animated gradient effect.

**Props**:
```tsx
interface GradientTextProps {
  children: string
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span'
}
```

**Usage**:
```tsx
import { GradientText } from '@/components/gradient-text'

<GradientText as="h1" className="text-5xl">
  Beautiful Gradient Text
</GradientText>
```

**Features**:
- Character-by-character animation
- Customizable HTML tag
- Gradient from primary to secondary
- Staggered animation

### Animated Background
**File**: `components/animated-background.tsx`

Moving gradient orbs background.

**Usage**:
```tsx
import { AnimatedBackground } from '@/components/animated-background'

export default function Page() {
  return (
    <>
      <AnimatedBackground />
      {/* Page content */}
    </>
  )
}
```

**Features**:
- Three floating gradient orbs
- Different animation speeds
- Non-intrusive (pointer-events: none)
- Fixed positioning

### Section Divider
**File**: `components/section-divider.tsx`

Animated divider between sections.

**Usage**:
```tsx
import { SectionDivider } from '@/components/section-divider'

<SectionDivider />
```

**Features**:
- Animated gradient line
- Pulsing dot
- Subtle animation
- Full width

---

## Data Visualization Components

### Skills Showcase
**File**: `components/skills-showcase.tsx`

Progress bars for skill levels.

**Props**:
```tsx
interface Skill {
  name: string
  level: number    // 0-100
  category: string
}

interface SkillsShowcaseProps {
  skills: Skill[]
  delay?: number
}
```

**Usage**:
```tsx
import { SkillsShowcase } from '@/components/skills-showcase'

const skills = [
  { name: 'React', level: 95, category: 'Frontend' },
  { name: 'TypeScript', level: 90, category: 'Frontend' },
  { name: 'Node.js', level: 85, category: 'Backend' },
]

<SkillsShowcase skills={skills} delay={0.1} />
```

**Features**:
- Animated progress bars
- Auto-incrementing counters
- Grouped by category
- Scroll-triggered animation

---

## Utility Components

### Theme Provider
**File**: `components/theme-provider.tsx`

Wrapper for theme management (next-themes).

**Usage**:
```tsx
import { ThemeProvider } from '@/components/theme-provider'

export default function RootLayout({ children }) {
  return (
    <ThemeProvider>
      {children}
    </ThemeProvider>
  )
}
```

---

## Page Layouts

### Home Page
**File**: `app/page.tsx`

Main landing page with multiple sections.

**Sections**:
- Navigation
- Hero section
- Stats counter
- Skills showcase
- Testimonials
- Footer

### Projects Page
**File**: `app/projects/page.tsx`

Showcase of completed projects.

**Features**:
- Grid layout
- Project cards with overlays
- Technology tags
- GitHub and live demo links
- Hover effects

### Education Page
**File**: `app/education/page.tsx`

Education timeline and certifications.

**Features**:
- Interactive timeline
- Education cards
- Achievements list
- Technical skills grid
- Year spans

### About Page
**File**: `app/about/page.tsx`

Personal introduction and professional info.

**Features**:
- About introduction
- Core values showcase
- Statistics display
- Animated avatar
- Professional overview

### Contact Page
**File**: `app/contact/page.tsx`

Contact information and contact form.

**Features**:
- Contact method cards
- Working contact form
- Form validation
- Success state animation
- Email, phone, location

---

## Component Usage Guidelines

### Animation Performance

Use `whileHover` and `whileTap` sparingly for better performance:

```tsx
// Good
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Click me
</motion.button>

// Better (CSS preferred for simple effects)
<button className="hover:scale-105 active:scale-95 transition-transform">
  Click me
</button>
```

### Styling Best Practices

Always use design tokens instead of hard-coded colors:

```tsx
// Good
<div className="bg-background text-foreground border border-border">
  Content
</div>

// Bad
<div className="bg-white text-black border border-gray-300">
  Content
</div>
```

### Component Composition

Combine components for complex layouts:

```tsx
<section>
  <ScrollReveal>
    <h2>Section Title</h2>
  </ScrollReveal>
  
  <div className="grid grid-cols-3 gap-8">
    {items.map((item, index) => (
      <FloatingCard key={item.id} delay={index * 0.1}>
        {/* Card content */}
      </FloatingCard>
    ))}
  </div>
</section>
```

---

## Creating Custom Components

Use this template for new components:

```tsx
'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface CustomComponentProps {
  children?: ReactNode
  className?: string
  delay?: number
}

export function CustomComponent({
  children,
  className = '',
  delay = 0,
}: CustomComponentProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className={`your-classes ${className}`}
    >
      {children}
    </motion.div>
  )
}
```

---

## Component Library Stats

- **Total Components**: 15+
- **Pages**: 5 (Home, Projects, Education, About, Contact)
- **Animations**: 20+
- **Custom CSS Effects**: 10+
- **Reusable Card Types**: 3 (Floating, Case Study, Blog Post)

All components are production-ready and fully typed with TypeScript!

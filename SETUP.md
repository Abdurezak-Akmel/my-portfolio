# Portfolio Setup & Deployment Guide

## Quick Start

### 1. Initial Setup

The portfolio comes fully configured with all dependencies installed. To get started:

```bash
# Navigate to the project directory
cd /vercel/share/v0-project

# Install dependencies (if needed)
pnpm install

# Start the development server
pnpm dev
```

The application will be available at `http://localhost:3000`

### 2. Customize Your Information

Edit the following files to personalize the portfolio:

#### Navigation & Footer
**File**: `components/navigation.tsx` & `components/footer.tsx`

- Update navigation links
- Add/remove menu items
- Update social media links (GitHub, LinkedIn, Twitter, Email)
- Customize footer text

#### Home Page
**File**: `app/page.tsx`

- Hero section content is in `components/hero.tsx`
- Update the main headline and description
- Modify CTA buttons
- Adjust stats in the hero section

#### Projects Page
**File**: `app/projects/page.tsx`

Replace the sample projects array:

```tsx
const projects = [
  {
    id: 1,
    title: 'Your Project Title',
    description: 'Project description',
    technologies: ['React', 'Next.js'],
    image: 'linear-gradient(...)', // or import actual image
    github: 'https://github.com/yourrepo',
    live: 'https://your-project.com',
  },
  // Add more projects...
]
```

#### Education Page
**File**: `app/education/page.tsx`

Update the education array:

```tsx
const education = [
  {
    id: 1,
    school: 'Your University',
    degree: 'Bachelor of Science',
    field: 'Your Field',
    startYear: 2020,
    endYear: 2024,
    description: 'Your education description',
    achievements: ['Achievement 1', 'Achievement 2'],
  },
  // Add more education entries...
]
```

#### About Page
**File**: `app/about/page.tsx`

- Update the personal introduction
- Modify core values
- Change statistics
- Update professional journey

#### Contact Page
**File**: `app/contact/page.tsx`

Update contact information:

```tsx
const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: 'your-email@example.com',
    href: 'mailto:your-email@example.com',
  },
  // Add/update other contact methods...
]
```

### 3. Customize Colors

Edit `/app/globals.css` to change the color scheme:

```css
:root {
  --primary: oklch(0.52 0.165 160.68);      /* Main brand color */
  --secondary: oklch(0.75 0.14 46.28);      /* Secondary color */
  --accent: oklch(0.71 0.22 342.55);        /* Accent color */
  --background: oklch(0.98 0.001 247.858);  /* Light background */
  --foreground: oklch(0.16 0.02 247.858);   /* Light text */
  /* ... */
}

.dark {
  --primary: oklch(0.72 0.18 160.68);       /* Dark primary */
  --secondary: oklch(0.85 0.15 46.28);      /* Dark secondary */
  /* ... */
}
```

Use OKLch color format or convert your colors:
- [OKLch Picker](https://oklch.com)
- [Color Converter](https://www.colorhexa.com)

### 4. Update Fonts

The portfolio uses:
- **Inter** - Body text and general content
- **Space Mono** - Code and technical content

To change fonts, edit `/app/layout.tsx`:

```tsx
import { YourFont } from 'next/font/google'

const yourFont = YourFont({
  subsets: ["latin"],
  variable: '--font-sans',
})
```

Then update `tailwind.config.ts`:

```ts
fontFamily: {
  sans: ['var(--font-sans)', 'sans-serif'],
}
```

### 5. Add Images

#### Portfolio Images

Place images in `/public/`:

```
/public
  /images
    /projects
    /education
    /testimonials
```

Update components to reference images:

```tsx
// Instead of gradients
image: '/images/projects/project1.jpg'

// Use in components
<img src={image} alt="Project" className="..." />
```

#### Favicon

Replace the favicon files in `/public/`:
- `icon-light-32x32.png`
- `icon-dark-32x32.png`
- `icon.svg`
- `apple-icon.png`

### 6. SEO Optimization

Edit `/app/layout.tsx` metadata:

```tsx
export const metadata: Metadata = {
  title: 'Your Name - Full Stack Developer',
  description: 'Your professional description here',
  // Add more metadata...
}
```

For individual pages, add metadata in each page file:

```tsx
export const metadata: Metadata = {
  title: 'Projects | Your Name',
  description: 'View my featured projects...',
}
```

---

## Development Guide

### File Structure

```
app/
├── page.tsx                 # Home page
├── projects/page.tsx        # Projects showcase
├── education/page.tsx       # Education & timeline
├── about/page.tsx          # About me
├── contact/page.tsx        # Contact form
├── layout.tsx              # Root layout
└── globals.css             # Global styles

components/
├── navigation.tsx          # Navigation bar
├── hero.tsx               # Hero section
├── footer.tsx             # Footer
├── floating-card.tsx      # Animated card
├── scroll-reveal.tsx      # Scroll animations
├── gradient-text.tsx      # Gradient text
├── animated-background.tsx # Animated BG
├── skills-section.tsx     # Skills showcase
├── stats-counter.tsx      # Statistics
├── testimonials-section.tsx # Testimonials
├── case-study-card.tsx    # Case study
├── blog-post-card.tsx     # Blog posts
└── ... more components
```

### Adding New Pages

Create a new file in `/app/{page-name}/page.tsx`:

```tsx
'use client'

import { Navigation } from '@/components/navigation'
import { AnimatedBackground } from '@/components/animated-background'
import { Footer } from '@/components/footer'

export default function NewPage() {
  return (
    <main className="relative min-h-screen">
      <AnimatedBackground />
      <Navigation />
      
      <section className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4">
          {/* Your content here */}
        </div>
      </section>
      
      <Footer />
    </main>
  )
}
```

### Adding New Components

Create components in `/components/{component-name}.tsx`:

```tsx
'use client'

import { motion } from 'framer-motion'

interface ComponentProps {
  // Your props here
}

export function ComponentName({ /* props */ }: ComponentProps) {
  return (
    <motion.div>
      {/* Your component JSX */}
    </motion.div>
  )
}
```

### Styling Guide

The portfolio uses Tailwind CSS with custom design tokens. Follow these patterns:

```tsx
// Use design tokens instead of hard-coded colors
<div className="bg-background text-foreground">
  {/* Good - uses design tokens */}
</div>

<div className="bg-gradient-to-r from-primary to-accent">
  {/* Gradient backgrounds */}
</div>

<motion.div className="hover:text-primary transition-colors">
  {/* Smooth transitions */}
</motion.div>
```

---

## Deployment

### Vercel (Recommended)

```bash
# Deploy to Vercel
vercel

# Or connect your Git repository and enable auto-deployment
```

### Environment Variables

Create a `.env.local` file for local development:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

For production, add environment variables in your deployment platform's settings.

### Build & Testing

```bash
# Build the project
pnpm build

# Run production build locally
pnpm start

# Run tests (if configured)
pnpm test

# Lint code
pnpm lint
```

### Performance Optimization

The portfolio is already optimized, but you can further improve by:

1. **Image Optimization**
   - Use Next.js Image component
   - Compress images before uploading
   - Use WebP format

2. **Font Optimization**
   - Use system fonts when possible
   - Limit font weights (currently using 400, 700)

3. **Animation Optimization**
   - Use CSS animations for simple effects
   - Use Framer Motion for complex animations
   - Enable hardware acceleration with `will-change`

---

## Troubleshooting

### Styles Not Loading

```bash
# Clear Next.js cache
rm -rf .next

# Rebuild
pnpm dev
```

### Theme Not Persisting

Ensure `next-themes` is installed:

```bash
pnpm add next-themes
```

### Build Fails

Check for TypeScript errors:

```bash
pnpm type-check
```

### Animations Not Playing

1. Check browser console for JavaScript errors
2. Ensure Framer Motion is installed
3. Verify elements are in viewport (check ScrollReveal threshold)

---

## Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

---

## Support

For questions or issues:
1. Check the README.md for general information
2. Review FEATURES.md for feature details
3. Check component files for implementation examples

---

## License

MIT License - Feel free to use this template for your portfolio!

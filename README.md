# Premium Portfolio Website

A stunning, dynamic portfolio website built with modern web technologies. Features beautiful animations, dark/light mode support, and a comprehensive showcase of projects, education, and skills.

## Features

✨ **Dynamic Animations**
- Smooth scroll-triggered reveals
- Floating and parallax effects
- Interactive micro-interactions
- Animated gradient text
- Floating cards with hover effects

🎨 **Beautiful Design System**
- Premium color palette with emerald, amber, and pink accents
- Fully customizable with CSS variables
- Responsive grid-based layout
- Modern glassmorphism effects

🌓 **Light & Dark Mode**
- Seamless theme switching with next-themes
- System preference detection
- Smooth transitions between themes
- Persistent theme selection

📱 **Fully Responsive**
- Mobile-first design approach
- Optimized for all screen sizes
- Touch-friendly interactions

🚀 **Performance Optimized**
- Next.js 16 with Turbopack
- Server-side rendering
- Optimized animations with Framer Motion
- Fast page transitions

## Pages

### Home `/`
- Eye-catching hero section with gradient text
- Animated statistics counter
- Skills and expertise showcase
- Client testimonials carousel
- Call-to-action buttons

### Projects `/projects`
- Showcase of featured projects
- Project cards with hover effects
- Technology tags
- GitHub and live demo links
- Detailed project descriptions

### Education `/education`
- Timeline-based education display
- Academic achievements
- Professional certifications
- Technical skills grid
- Interactive timeline with animations

### About `/about`
- Personal introduction
- Core values showcase
- Experience statistics
- Animated avatar placeholder
- Professional journey overview

### Contact `/contact`
- Contact information display
- Working contact form with validation
- Success state animation
- Email, phone, and location details
- Social media links in footer

## Technologies Used

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Utility-first CSS
- **Framer Motion** - Advanced animations
- **React Intersection Observer** - Scroll triggers

### UI Components & Libraries
- **Lucide React** - Beautiful icons
- **next-themes** - Dark mode support

### Styling
- Custom CSS animations
- Design tokens with CSS variables
- Gradient effects and glassmorphism
- Responsive typography

## Color Palette

**Light Mode:**
- Primary: Emerald (#52a9b4)
- Secondary: Amber (#c0a04e)
- Accent: Pink (#b53d5c)
- Background: Off-white
- Foreground: Deep gray

**Dark Mode:**
- Primary: Bright emerald
- Secondary: Light amber
- Accent: Light pink
- Background: Deep navy
- Foreground: Off-white

## Getting Started

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to the project
cd portfolio

# Install dependencies
pnpm install
```

### Development

```bash
# Start the development server
pnpm dev

# Open http://localhost:3000 in your browser
```

### Build

```bash
# Create a production build
pnpm build

# Start the production server
pnpm start
```

## Project Structure

```
portfolio/
├── app/
│   ├── page.tsx                 # Home page
│   ├── projects/page.tsx        # Projects page
│   ├── education/page.tsx       # Education page
│   ├── about/page.tsx           # About page
│   ├── contact/page.tsx         # Contact page
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles and animations
├── components/
│   ├── navigation.tsx           # Main navigation bar
│   ├── hero.tsx                 # Hero section
│   ├── skills-section.tsx       # Skills showcase
│   ├── stats-counter.tsx        # Animated statistics
│   ├── testimonials-section.tsx # Client testimonials
│   ├── footer.tsx               # Footer component
│   ├── floating-card.tsx        # Animated card component
│   ├── scroll-reveal.tsx        # Scroll-triggered animations
│   ├── gradient-text.tsx        # Gradient text effect
│   ├── animated-background.tsx  # Animated background
│   ├── case-study-card.tsx      # Case study component
│   ├── section-divider.tsx      # Section divider
│   └── theme-provider.tsx       # Theme provider
├── public/                      # Static assets
├── tailwind.config.ts           # Tailwind configuration
├── next.config.mjs              # Next.js configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Project dependencies
```

## Customization

### Colors

Edit `/app/globals.css` to customize colors:

```css
:root {
  --primary: oklch(0.52 0.165 160.68);
  --secondary: oklch(0.75 0.14 46.28);
  --accent: oklch(0.71 0.22 342.55);
  /* ... more colors ... */
}
```

### Typography

Fonts are configured in `/app/layout.tsx`:
- **Sans**: Inter (body text)
- **Mono**: Space Mono (code)

### Content

Update the following files with your information:
- `/components/navigation.tsx` - Navigation links
- `/components/footer.tsx` - Footer content and social links
- `/app/projects/page.tsx` - Project showcase
- `/app/education/page.tsx` - Education details
- `/app/about/page.tsx` - Personal information
- `/app/contact/page.tsx` - Contact information

## Animation Components

### ScrollReveal
Automatically triggers animations when elements enter the viewport.

```tsx
<ScrollReveal delay={0.2}>
  <p>This content will animate on scroll</p>
</ScrollReveal>
```

### FloatingCard
Card component with hover animations.

```tsx
<FloatingCard delay={0.1}>
  <h3>Card Title</h3>
  <p>Card content</p>
</FloatingCard>
```

### GradientText
Text with animated gradient effect.

```tsx
<GradientText as="h1">
  Beautiful Gradient Text
</GradientText>
```

## Deployment

### Vercel (Recommended)

```bash
# Deploy to Vercel
vercel
```

### Other Platforms

This Next.js project can be deployed to any platform supporting Node.js:
- AWS Amplify
- Netlify
- GitHub Pages
- DigitalOcean
- Docker containers

## Performance Metrics

- Optimized animations using Framer Motion
- Server-side rendering for SEO
- Static generation for fast page loads
- Image optimization
- CSS and JavaScript minification

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Contributing

Contributions, issues, and feature requests are welcome!

## Contact

For questions or suggestions, feel free to reach out through the contact form on the website or contact me directly.

---

Built with ❤️ using Next.js, React, and Tailwind CSS

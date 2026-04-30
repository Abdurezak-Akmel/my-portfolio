# Deployment Checklist & Guide

## Pre-Deployment Checklist

### Content Updates
- [ ] Update navigation links in `components/navigation.tsx`
- [ ] Update footer content in `components/footer.tsx`
- [ ] Update projects in `app/projects/page.tsx`
- [ ] Update education in `app/education/page.tsx`
- [ ] Update about page in `app/about/page.tsx`
- [ ] Update contact information in `app/contact/page.tsx`
- [ ] Add social media links throughout

### Customization
- [ ] Change color scheme in `app/globals.css`
- [ ] Update fonts in `app/layout.tsx`
- [ ] Add custom favicon files in `/public/`
- [ ] Update page titles and descriptions
- [ ] Add images to `/public/images/`
- [ ] Update all placeholder content

### Testing
- [ ] Test on desktop (Chrome, Firefox, Safari)
- [ ] Test on mobile (iPhone, Android)
- [ ] Test dark mode toggle
- [ ] Test navigation links
- [ ] Test contact form
- [ ] Check animations performance
- [ ] Verify all images load correctly
- [ ] Check console for errors (F12)

### Performance
- [ ] Run Lighthouse audit
- [ ] Check bundle size: `pnpm build`
- [ ] Verify no console warnings
- [ ] Test on slow 3G network
- [ ] Check Core Web Vitals

### SEO
- [ ] Add meta description to all pages
- [ ] Update OG (Open Graph) tags
- [ ] Add Twitter card meta tags
- [ ] Create sitemap
- [ ] Add robots.txt
- [ ] Test with Google's Mobile-Friendly Test

### Accessibility
- [ ] Test keyboard navigation
- [ ] Check color contrast ratios
- [ ] Verify all images have alt text
- [ ] Test with screen reader
- [ ] Check heading hierarchy

---

## Deployment Steps

### Option 1: Vercel (Recommended)

**Step 1: Prepare Repository**
```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Initial portfolio commit"

# Create repository on GitHub, then:
git branch -M main
git remote add origin https://github.com/yourusername/portfolio.git
git push -u origin main
```

**Step 2: Deploy to Vercel**
```bash
# Install Vercel CLI
pnpm add -g vercel

# Deploy
vercel
```

Or connect through Vercel dashboard:
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Click "Deploy"

**Step 3: Configure Domain**
1. Go to project settings in Vercel dashboard
2. Navigate to "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions
5. Wait for SSL certificate (usually 24-48 hours)

**Step 4: Environment Variables (if needed)**
```bash
# In Vercel dashboard → Settings → Environment Variables
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

### Option 2: GitHub Pages

**Step 1: Configure Next.js for static export**

Edit `next.config.mjs`:
```js
const nextConfig = {
  output: 'export',
  distDir: 'out',
};
```

**Step 2: Update package.json scripts**
```json
{
  "scripts": {
    "build": "next build",
    "deploy": "npm run build && git add out/ && git commit -m 'Deploy' && git push"
  }
}
```

**Step 3: Deploy**
```bash
pnpm build
git add .
git commit -m "Deploy to GitHub Pages"
git push origin main
```

**Step 4: Enable GitHub Pages**
1. Go to repository Settings
2. Navigate to "Pages"
3. Set source to "Deploy from a branch"
4. Select "main" branch and "/root" folder

### Option 3: Netlify

**Step 1: Connect GitHub**
1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Connect your GitHub account
4. Select your portfolio repository

**Step 2: Configure Build Settings**
- Build command: `pnpm build`
- Publish directory: `.next`

**Step 3: Deploy**
- Click "Deploy site"
- Wait for automatic deployment

**Step 4: Add Custom Domain**
1. Go to Site settings
2. Domain settings
3. Add your custom domain

### Option 4: Docker Deployment

**Create Dockerfile**:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install

COPY . .

RUN pnpm build

EXPOSE 3000

CMD ["pnpm", "start"]
```

**Build and Run**:
```bash
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

---

## Post-Deployment Checklist

### Verification
- [ ] Website loads correctly
- [ ] All pages accessible
- [ ] Dark mode works
- [ ] Forms submit successfully
- [ ] No 404 errors in console
- [ ] Images load properly
- [ ] Animations play smoothly

### SEO & Analytics
- [ ] Submit sitemap to Google Search Console
- [ ] Add Google Analytics
- [ ] Set up Vercel Analytics (if using Vercel)
- [ ] Monitor performance metrics
- [ ] Check indexing status

### Monitoring
- [ ] Set up error tracking (Sentry)
- [ ] Enable monitoring dashboards
- [ ] Set up uptime monitoring
- [ ] Configure email alerts

### Backup & Security
- [ ] Enable automatic backups
- [ ] Set up GitHub branch protection
- [ ] Review security headers
- [ ] Implement rate limiting (if needed)
- [ ] Set up CORS properly

---

## Continuous Deployment

### Automatic Deployments

**With Vercel** (Default):
- Every push to main branch deploys automatically
- Preview deployments for pull requests

**With GitHub Actions**:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install -g pnpm
      - run: pnpm install
      - run: pnpm build
      - uses: JamesIves/github-pages-deploy-action@v4
        with:
          branch: gh-pages
          folder: out
```

---

## Performance Optimization

### Lighthouse Score Targets
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+

### Optimization Tips

**Image Optimization**:
```tsx
import Image from 'next/image'

<Image
  src="/image.jpg"
  alt="Description"
  width={800}
  height={600}
  priority
/>
```

**Font Optimization**:
```tsx
// Already configured with next/font
// Fonts are preloaded automatically
```

**Code Splitting**:
```tsx
import dynamic from 'next/dynamic'

const HeavyComponent = dynamic(
  () => import('@/components/heavy'),
  { loading: () => <p>Loading...</p> }
)
```

---

## Troubleshooting Deployment

### Build Fails

**Error: Module not found**
```bash
# Clear cache and reinstall
rm -rf node_modules .next
pnpm install
pnpm build
```

**Error: TypeScript issues**
```bash
# Check types
pnpm type-check

# Fix types
pnpm tsc --noEmit
```

### Site Not Loading

**Check Vercel logs**:
1. Go to Vercel dashboard
2. Click on your project
3. Go to "Deployments"
4. Click on failed deployment
5. Review build logs

**Check GitHub Pages**:
1. Go to repository Settings
2. Check GitHub Pages section
3. Review Actions tab for build errors

### Performance Issues

**Check bundle size**:
```bash
pnpm build
# Check .next/static directory size
```

**Optimize with**:
- Image compression
- Code splitting
- Remove unused dependencies
- Minify CSS and JavaScript

### SSL Certificate Issues

**With Vercel**:
- Usually automatic, wait 24-48 hours
- Force renewal: Settings → Domains → Manage

**Manual renewal**:
```bash
# If using Let's Encrypt
certbot renew
```

---

## Monitoring & Maintenance

### Weekly Tasks
- [ ] Check error tracking dashboard
- [ ] Monitor analytics
- [ ] Review server logs
- [ ] Test critical paths

### Monthly Tasks
- [ ] Review performance metrics
- [ ] Update dependencies
- [ ] Check security vulnerabilities
- [ ] Backup data

### Quarterly Tasks
- [ ] Update content
- [ ] Review SEO performance
- [ ] Analyze user behavior
- [ ] Plan new features

### Yearly Tasks
- [ ] Full security audit
- [ ] Technology stack review
- [ ] Major dependency updates
- [ ] Architecture improvements

---

## Useful Commands

```bash
# Development
pnpm dev              # Start dev server
pnpm build            # Build for production
pnpm start            # Start production server

# Testing
pnpm lint             # Run ESLint
pnpm type-check       # Check TypeScript

# Deployment
vercel                # Deploy to Vercel
vercel --prod         # Deploy to production

# Maintenance
pnpm update           # Update dependencies
pnpm outdated         # Check outdated packages
pnpm audit            # Security audit
```

---

## Support Resources

- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Deploy](https://docs.netlify.com/)
- [GitHub Pages Guide](https://docs.github.com/en/pages)

---

## Notes

- Keep your `.env.local` file private and out of version control
- Regularly update dependencies for security patches
- Monitor error logs and performance metrics
- Backup your database/content regularly
- Keep your SSL certificate up to date

Congratulations! Your portfolio is live! 🎉

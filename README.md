# Premium Personal Portfolio

A production-ready personal branding platform built with React, Vite, Tailwind CSS, and Framer Motion. Designed for students, freelancers, developers, and professionals who want a recruiter-friendly, premium online presence.

## Features

- **11 polished sections** — Hero, About, Journey Timeline, Skills Hub, Project Showcase, Achievement Center, Experience, Recruiter Dashboard, Testimonials, Contact Center, Footer
- **Dark / Light mode** with persistent theme preference
- **Glassmorphism UI** with gradient accents and scroll animations
- **Interactive elements** — typing effect, skill bars, project filter/search, animated counters, testimonial carousel
- **SEO optimized** — meta tags, Open Graph, JSON-LD structured data, sitemap, robots.txt
- **Accessible** — semantic HTML, skip link, ARIA labels, reduced-motion support
- **Performance** — code splitting, lazy-loaded images, optimized Vite build

## Tech Stack

- React 18
- Vite 6
- Tailwind CSS 3
- Framer Motion 11
- react-helmet-async

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Customization

Edit `src/data/portfolio.js` to update:

- Personal info, social links, contact details
- Skills, projects, experience, testimonials
- Achievements, journey timeline, SEO metadata

Replace assets in `public/assets/`:

- `profile.svg` → your photo
- `resume.pdf` → your resume
- `project-*.svg` → project screenshots
- `og-image.jpg` → social share image

## Deployment

Live site: https://client-portfolio-two-pink.vercel.app/

### Vercel / Netlify

1. Push to GitHub
2. Import repository
3. Build command: `npm run build`
4. Output directory: `dist`

### GitHub Pages

Add to `vite.config.js`:

```js
base: '/your-repo-name/'
```

## Project Structure

```
├── public/
│   ├── assets/          # Static images & resume
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/      # Navbar, Footer, LoadingScreen, UI
│   ├── sections/        # All page sections
│   ├── data/            # Portfolio content (single source of truth)
│   ├── hooks/           # Custom React hooks
│   ├── context/         # Theme context
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── tailwind.config.js
└── vite.config.js
```

## License

MIT — free to use and customize for personal portfolios.

# Akarsh Kumar Mishra - AI Engineer Portfolio

A premium futuristic portfolio website showcasing AI engineering expertise with a modern dark aesthetic, neon glowing UI, and smooth animations.

## 🚀 Features

- **Modern Dark Theme** - Cyberpunk-inspired design with neon purple and blue accents
- **Smooth Animations** - Framer Motion-powered interactions and scroll animations
- **Responsive Design** - Fully optimized for mobile, tablet, and desktop
- **Performance Optimized** - Optimized images, fonts, and code splitting
- **SEO Ready** - Sitemap, robots.txt, and meta tags included
- **TypeScript** - Full type safety for better development experience

## 📋 Sections

1. **Navbar** - Sticky navigation with smooth scrolling
2. **Hero** - Eye-catching introduction with AI-themed visuals
3. **About** - Professional background and expertise highlights
4. **Skills** - Technical skills with neon card designs
5. **Projects** - Featured portfolio projects with descriptions
6. **Certifications** - Professional certifications and achievements
7. **Contact** - Direct contact options and call-to-action

## 🛠️ Tech Stack

- **Framework** - Next.js 16 with Turbopack
- **Styling** - Tailwind CSS v4
- **Animations** - Framer Motion
- **Icons** - Lucide React
- **Fonts** - Google Fonts (Inter, JetBrains Mono)
- **Deployment** - Vercel

## 📦 Installation

### Local Development

```bash
# Clone the repository
git clone https://github.com/29akarsh/portfolio.git
cd portfolio

# Install dependencies
pnpm install

# Run development server
pnpm dev

# Open http://localhost:3000 in your browser
```

### Build for Production

```bash
# Build the application
pnpm build

# Start production server
pnpm start
```

## 🚢 Deployment

### Deploy to Vercel (Recommended)

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import the repository in [Vercel](https://vercel.com/new)
3. Vercel will auto-detect Next.js and configure the build
4. Click Deploy

Your site will be live at `your-domain.vercel.app`

### Deploy to Other Platforms

The portfolio can be deployed to any platform that supports Node.js:

- **Netlify** - Configure build command: `pnpm build` and publish directory: `.next`
- **Docker** - Build a Docker image using the provided configuration
- **Self-hosted** - Use `pnpm build && pnpm start` to run the server

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page
│   ├── globals.css         # Global styles and animations
│   └── sitemap.ts          # XML sitemap for SEO
├── components/
│   ├── navbar.tsx          # Navigation bar
│   ├── hero-section.tsx    # Hero banner
│   ├── about-section.tsx   # About section
│   ├── skills-section.tsx  # Skills showcase
│   ├── projects-section.tsx # Projects portfolio
│   ├── certifications-section.tsx # Certifications
│   ├── contact-section.tsx # Contact CTA
│   ├── footer.tsx          # Footer
│   ├── particle-background.tsx # Particle effects
│   ├── loading-screen.tsx  # Loading animation
│   └── cursor-glow.tsx     # Cursor glow effect
├── public/
│   ├── resume.pdf          # Downloadable resume
│   ├── robots.txt          # SEO robots file
│   └── images/             # Project thumbnails
├── next.config.mjs         # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
└── tsconfig.json           # TypeScript configuration
```

## 🎨 Customization

### Update Personal Information

1. **Contact Section** - Edit `components/contact-section.tsx`
   - Update email address
   - Modify social links

2. **Hero Section** - Edit `components/hero-section.tsx`
   - Change name and title
   - Update introduction text

3. **About Section** - Edit `components/about-section.tsx`
   - Update profile information
   - Modify skill highlights

4. **Skills Section** - Edit `components/skills-section.tsx`
   - Add or remove skills
   - Organize by categories

5. **Projects Section** - Edit `components/projects-section.tsx`
   - Add new projects
   - Update project descriptions
   - Include GitHub/Demo links

6. **Certifications** - Edit `components/certifications-section.tsx`
   - Add your certifications
   - Update dates and institutions

### Customize Colors

Edit `app/globals.css` to modify the color scheme:

```css
@theme inline {
  --color-background: /* your background color */;
  --color-foreground: /* your text color */;
  --color-primary: /* your primary color */;
  --color-accent: /* your accent color */;
}
```

## 📊 Performance Optimization

The portfolio includes several optimizations:

- **Image Optimization** - Automatic image compression and format conversion
- **Code Splitting** - Components are lazy-loaded for faster page loads
- **CSS Purging** - Unused styles are removed from production builds
- **Font Optimization** - Fonts are preloaded and optimized
- **Compression** - All assets are gzip compressed

## 🔒 Security

Security headers are configured in `vercel.json`:
- X-Content-Type-Options
- X-Frame-Options
- X-XSS-Protection
- Referrer-Policy

## 📄 License

This project is open source and available for personal use.

## 👨‍💻 Author

**Akarsh Kumar Mishra**
- Email: akarshmishra87@gmail.com
- GitHub: [@29akarsh](https://github.com/29akarsh)
- LinkedIn: [Akarsh Mishra](https://linkedin.com/in/akarsh)

## 🤝 Support

For issues, suggestions, or improvements, please open an issue on GitHub or contact me directly.

---

Made with ❤️ by Akarsh Kumar Mishra

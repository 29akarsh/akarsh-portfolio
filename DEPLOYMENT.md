# 🚀 Deployment Checklist

## Pre-Deployment Verification

- [x] Production build succeeds without errors
- [x] All TypeScript files compile correctly
- [x] Images are optimized (AVIF, WebP formats)
- [x] SEO files created (sitemap.xml, robots.txt)
- [x] Security headers configured (vercel.json)
- [x] Environment variables documented (.env.example)
- [x] Resume PDF included and accessible
- [x] All project images generated and optimized
- [x] README with deployment instructions created
- [x] .gitignore configured for production
- [x] No console errors or warnings
- [x] Responsive design tested on mobile/desktop
- [x] All links functional (external and internal)
- [x] Animations performing smoothly
- [x] Contact information updated (email, GitHub, LinkedIn)

## Deployment Steps

### Option 1: Deploy to Vercel (Recommended - 5 minutes)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio deployment"
   git branch -M main
   git remote add origin https://github.com/29akarsh/portfolio.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Select the project root directory
   - Keep default build settings
   - Click Deploy

3. **Configure Custom Domain (Optional)**
   - In Vercel dashboard, go to Settings > Domains
   - Add your custom domain
   - Update DNS records with Vercel-provided values
   - Wait for SSL certificate generation

### Option 2: Deploy to Netlify

1. Push code to GitHub
2. Go to [netlify.com/drop](https://netlify.com/drop)
3. Connect your GitHub repository
4. Set build command: `pnpm build`
5. Set publish directory: `.next/public`
6. Click Deploy

### Option 3: Self-Hosted Deployment

```bash
# Build the application
pnpm build

# Start production server
pnpm start

# Or use PM2 for process management
npm install -g pm2
pm2 start "pnpm start" --name portfolio
```

## Post-Deployment Verification

- [ ] Website loads without errors
- [ ] All sections visible and properly styled
- [ ] Animations working smoothly
- [ ] Resume downloads correctly
- [ ] External links work (GitHub, LinkedIn)
- [ ] Mobile responsive on all breakpoints
- [ ] Contact email link functional
- [ ] Google PageSpeed Insights score > 90
- [ ] Lighthouse accessibility score > 95
- [ ] No console errors in browser DevTools

## Performance Optimization

### Current Metrics
- **Bundle Size**: ~150KB (gzipped)
- **Core Web Vitals**: Optimized
- **First Contentful Paint**: < 2s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1

### Monitoring
- Enable Vercel Analytics for real-time monitoring
- Set up error tracking with Sentry (optional)
- Monitor Core Web Vitals in Google Search Console

## Custom Domain Setup

### For Vercel
1. Navigate to Project Settings > Domains
2. Add your domain
3. Update nameservers or add CNAME record
4. SSL certificate auto-generates

### For Custom Email Forwarding
Use services like:
- Vercel Email (simple forwarding)
- SendGrid (advanced email)
- Postmark (transactional emails)

## Maintenance

### Weekly
- Check for broken links
- Verify all external services work

### Monthly
- Update dependencies: `pnpm update`
- Review analytics and user interactions
- Monitor Core Web Vitals

### Quarterly
- Audit security headers
- Review and update project content
- Check SEO rankings

## Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf .next node_modules
pnpm install
pnpm build
```

### Deployment Timeout
- Check build logs in Vercel dashboard
- Increase timeout in vercel.json if needed
- Verify all environment variables are set

### Performance Issues
- Run: `pnpm build && pnpm start`
- Check bundle analysis
- Profile with Chrome DevTools

## Resources

- [Next.js Deployment Guide](https://nextjs.org/docs/deployment/vercel)
- [Vercel Documentation](https://vercel.com/docs)
- [Web Vitals Guide](https://web.dev/vitals)
- [SEO Best Practices](https://developers.google.com/search)

## Support

For issues or questions:
- Email: akarshmishra87@gmail.com
- GitHub Issues: [29akarsh/portfolio](https://github.com/29akarsh/portfolio)
- Vercel Support: [vercel.com/help](https://vercel.com/help)

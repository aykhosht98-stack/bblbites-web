# Cloudflare Pages Deployment Guide

## Build Configuration

### Build Command
```bash
npm install && npm run build
```

### Output Directory
```
dist
```

### Node Version
```
20.x (or 18.x minimum)
```

## Cloudflare Pages Settings

1. **Framework Preset:** Astro
2. **Build Command:** `npm install && npm run build`
3. **Build Output Directory:** `dist`
4. **Node Version:** `20` (or `18` minimum)
5. **Environment Variables:** None required for V1

## Custom Domain Setup

1. Add custom domain `bblbites.com` in Cloudflare Pages
2. Update DNS records as instructed by Cloudflare
3. Enable SSL/TLS (automatic with Cloudflare)

## Post-Deployment Checklist

- [ ] Verify all routes are accessible
- [ ] Test `/download` page on iOS and Android devices
- [ ] Test `/qr/[code]` resolver with sample code
- [ ] Test `/r/[slug]` restaurant preview page
- [ ] Verify `.well-known` files are accessible:
  - `https://bblbites.com/.well-known/assetlinks.json`
  - `https://bblbites.com/.well-known/apple-app-site-association`
- [ ] Update `.well-known` files with actual app IDs and certificates
- [ ] Replace placeholder App Store and Play Store URLs
- [ ] Replace placeholder legal content with reviewed text

## Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:4321`

## Production Build

```bash
npm run build
npm run preview
```


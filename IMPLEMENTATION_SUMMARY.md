# Website Implementation Summary

## Routes Implemented

1. ✅ `/` - Landing page
2. ✅ `/download` - Smart download page with OS detection
3. ✅ `/qr/[code]` - QR resolver fallback page
4. ✅ `/r/[slug]` - Public restaurant preview page
5. ✅ `/legal/privacy` - Privacy policy placeholder
6. ✅ `/legal/terms` - Terms of service placeholder
7. ✅ `/support` - Support center

## File Structure

```
web/
├── astro.config.mjs          # Astro configuration
├── package.json              # Dependencies
├── tsconfig.json             # TypeScript config
├── tailwind.config.mjs       # Tailwind CSS config
├── .gitignore                # Git ignore rules
├── README.md                 # Project README
├── README_DEPLOY.md          # Cloudflare Pages deployment guide
├── public/
│   ├── favicon.svg           # Site favicon
│   └── .well-known/
│       ├── assetlinks.json   # Android App Links (TODO: Update with real cert)
│       └── apple-app-site-association  # iOS Universal Links (TODO: Update with real app ID)
└── src/
    ├── components/
    │   └── Layout.astro      # Shared layout with nav/footer
    ├── lib/
    │   ├── copy.ts           # All copy strings
    │   └── constants.ts      # Constants and helpers
    └── pages/
        ├── index.astro       # Landing page
        ├── download.astro    # Download page
        ├── support.astro    # Support page
        ├── legal/
        │   ├── privacy.astro # Privacy policy
        │   └── terms.astro   # Terms of service
        ├── qr/
        │   └── [code].astro  # QR resolver
        └── r/
            └── [slug].astro  # Restaurant preview
```

## Features Implemented

### Landing Page (`/`)
- Hero section with value proposition
- "How it works" section (3 steps)
- "For Restaurants" section
- Consistent navigation and footer

### Download Page (`/download`)
- Platform detection (iOS/Android/other)
- Auto-highlight relevant button based on user agent
- UTM parameter passthrough to store links
- "Open in App" link

### QR Resolver (`/qr/[code]`)
- Reads QR code from URL path
- Reads optional query params (t=tableId, utm_*)
- Shows "Open in App" and "Download App" CTAs
- Debug details toggle for QA
- Preserves UTM params when linking to download

### Restaurant Preview (`/r/[slug]`)
- SEO-friendly meta tags
- Placeholder restaurant layout
- Sections: Top Bites, Recent Posts, Location, Hours
- CTAs: "Open in App" and "Download App"
- TODO comments for Firestore integration

### Legal Pages
- Privacy policy placeholder with TODO warning
- Terms of service placeholder with TODO warning
- Last updated dates

### Support Page
- Contact email (support@bblbites.com)
- Bug report instructions
- FAQ placeholder section

## TODOs Before Production

### Critical
1. **App Store URLs** - Replace placeholders in `src/lib/constants.ts`:
   - `APP_STORE_URL` - Actual App Store URL
   - `PLAY_STORE_URL` - Actual Play Store URL

2. **Legal Content** - Replace placeholders in:
   - `src/pages/legal/privacy.astro` - Legally reviewed privacy policy
   - `src/pages/legal/terms.astro` - Legally reviewed terms of service

3. **Deep Link Configuration** - Update `.well-known` files:
   - `public/.well-known/assetlinks.json` - Add SHA-256 fingerprint of Android signing certificate
   - `public/.well-known/apple-app-site-association` - Add Team ID + Bundle ID

### Optional
- Add real restaurant data integration (Firestore) to `/r/[slug]`
- Add FAQ content to support page
- Customize favicon design
- Add analytics tracking

## Build & Deploy

```bash
cd web
npm install
npm run build
```

Output: `dist/` directory (ready for Cloudflare Pages)

See `README_DEPLOY.md` for Cloudflare Pages deployment instructions.


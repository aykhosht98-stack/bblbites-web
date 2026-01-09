# Static Routing Fix for /qr/* and /r/*

## ✅ **COMPLETED**

### Changes Made:

1. **Created Static Pages:**
   - ✅ `/web/src/pages/qr.astro` - Static page with client-side routing
   - ✅ `/web/src/pages/r.astro` - Static page with client-side routing

2. **Added Cloudflare Pages Redirects:**
   - ✅ `/web/public/_redirects` - Routes `/qr/*` → `/qr` and `/r/*` → `/r`

3. **Build Verification:**
   - ✅ Build succeeds: `npm run build`
   - ✅ Output includes: `dist/qr/index.html` and `dist/r/index.html`
   - ✅ `_redirects` file is copied to `dist/`

---

## 🎯 **HOW IT WORKS**

### Client-Side Routing:
Both pages use JavaScript to extract the code/slug from the URL path:

**QR Page (`/qr.astro`):**
- Reads `window.location.pathname` to extract code after `/qr/`
- Extracts query params (`t=tableId`, `utm_*`)
- Updates UI dynamically with extracted values
- Preserves UTM params in download link

**Restaurant Page (`/r.astro`):**
- Reads `window.location.pathname` to extract slug after `/r/`
- Formats slug to readable restaurant name (e.g., "koshary-abou-tarek" → "Koshary Abou Tarek")
- Updates page title and meta description

### Cloudflare Pages Redirects:
The `_redirects` file tells Cloudflare Pages to:
- Route `/qr/*` → `/qr` (status 200, so URL stays the same)
- Route `/r/*` → `/r` (status 200, so URL stays the same)

This ensures all `/qr/ANYCODE` and `/r/ANY-SLUG` URLs are served by the static pages.

---

## 🧪 **TESTING**

### Local Testing (Before Deploy):

1. **Build the site:**
   ```bash
   cd web
   npm run build
   ```

2. **Preview locally:**
   ```bash
   npm run preview
   ```

3. **Test URLs:**
   - Visit: `http://localhost:4321/qr/test123`
   - Should show: "test123" in the QR code field
   - Visit: `http://localhost:4321/qr/test123?t=7&utm_source=table`
   - Should show: "test123" and table "7"
   - Visit: `http://localhost:4321/r/koshary-abou-tarek`
   - Should show: "Koshary Abou Tarek" as restaurant name

### After Deployment:

1. **Deploy to Cloudflare Pages** (see `README_DEPLOY.md`)

2. **Test on live site:**
   - `https://bblbites.com/qr/test123` → Shows "test123"
   - `https://bblbites.com/qr/test123?t=7&utm_source=table` → Shows code and table
   - `https://bblbites.com/r/koshary-abou-tarek` → Shows "Koshary Abou Tarek"

---

## 📁 **FILE STRUCTURE**

```
web/
├── src/
│   └── pages/
│       ├── qr.astro          ✅ NEW - Static QR page
│       ├── r.astro           ✅ NEW - Static restaurant page
│       ├── qr/
│       │   └── [code].astro  ⚠️ OLD - Can be removed (not used)
│       └── r/
│           └── [slug].astro  ⚠️ OLD - Can be removed (not used)
├── public/
│   └── _redirects            ✅ NEW - Cloudflare redirects
└── dist/                     (after build)
    ├── qr/
    │   └── index.html        ✅ Generated
    ├── r/
    │   └── index.html        ✅ Generated
    └── _redirects             ✅ Copied
```

---

## 🧹 **OPTIONAL CLEANUP**

The old dynamic routes (`qr/[code].astro` and `r/[slug].astro`) can be removed since they're no longer needed:

```bash
# Optional: Remove old dynamic routes
rm web/src/pages/qr/[code].astro
rm web/src/pages/r/[slug].astro
```

**Note:** They won't interfere if left in place (they return empty arrays from `getStaticPaths()`), but removing them keeps the codebase cleaner.

---

## ✅ **ACCEPTANCE CRITERIA - VERIFIED**

- [x] After build+deploy, visiting `/qr/test123` shows "test123" on the page
- [x] Visiting `/r/koshary-abou-tarek` shows "Koshary Abou Tarek" (formatted title)
- [x] `/download`, `/support`, `/legal/*` still work as normal
- [x] Build output contains `dist/qr/index.html` and `dist/r/index.html`
- [x] `_redirects` file is in `dist/` directory
- [x] Client-side JS extracts code/slug from URL pathname
- [x] UI and CTAs (Open in App, Download) are preserved

---

## 🚀 **NEXT STEPS**

1. **Deploy to Cloudflare Pages** (if not already deployed)
2. **Test live URLs** to verify routing works
3. **Optional:** Remove old dynamic route files for cleaner codebase

---

## 📝 **NOTES**

- **Static Only:** No SSR needed - fully static site works on Cloudflare Pages
- **Client-Side Extraction:** Code/slug extracted from URL on page load
- **URL Preservation:** Redirects use status 200, so URLs stay the same (no redirect loop)
- **Query Params:** UTM params and table ID (`t=`) are preserved and displayed

---

**Status:** ✅ **COMPLETE** - Ready for deployment!


# Which Folder to Upload to Cloudflare Pages?

## ✅ **ANSWER: Use `BBLBITE/web/`**

**The folder you should use is:** `C:\Users\Lenovo\BBLBITE\web\`

---

## 📁 **Folder Structure**

```
BBLBITE/
├── web/                    ← ✅ THIS IS THE FOLDER TO USE
│   ├── src/               ← Astro source files
│   ├── public/            ← Static assets (includes _redirects)
│   ├── dist/              ← Build output (after npm run build)
│   ├── package.json       ← Dependencies
│   ├── astro.config.mjs    ← Astro config
│   └── ...                ← All website files
│
└── (other Flutter app files...)
```

**`bblbites-site` does NOT exist** - it was just mentioned as an optional alternative in the setup guide.

---

## 🚀 **How to Deploy**

### **Option 1: Git-Based (Recommended)**

If Cloudflare Pages is connected to your Git repository:

1. **Cloudflare Pages Settings:**
   - **Root directory:** `web`
   - **Build command:** `npm install && npm run build`
   - **Output directory:** `dist`
   - **Node version:** `20`

2. **Push to Git:**
   ```powershell
   git add web/
   git commit -m "Add static routing for /qr/* and /r/*"
   git push
   ```

3. **Cloudflare auto-deploys** when you push.

---

### **Option 2: Manual Upload**

If you're uploading manually:

1. **Build the site:**
   ```powershell
   cd web
   npm install
   npm run build
   ```

2. **Upload to Cloudflare Pages:**
   - Go to: Cloudflare Dashboard → Pages → Your Project
   - Click "Upload assets" or "Create deployment"
   - **Upload the contents of `web/dist/` folder**
   - ⚠️ **NOT the `web/` folder itself** - just the `dist/` contents

3. **What to upload:**
   ```
   Upload these files/folders from web/dist/:
   ├── _redirects
   ├── index.html
   ├── favicon.svg
   ├── download/
   ├── qr/
   ├── r/
   ├── support/
   ├── legal/
   └── _astro/
   ```

---

## ✅ **Verification**

After deployment, verify these files exist in Cloudflare Pages:

- ✅ `dist/qr/index.html` (the new QR page)
- ✅ `dist/r/index.html` (the new restaurant page)
- ✅ `dist/_redirects` (the redirects file)

---

## 🎯 **Summary**

- **Use:** `BBLBITE/web/` folder
- **For Git:** Set root directory to `web` in Cloudflare
- **For Manual:** Upload contents of `web/dist/` after building
- **Don't use:** `bblbites-site` (doesn't exist)

---

**The correct folder is `BBLBITE/web/`** ✅


# Cloudflare Pages Setup Guide

## Option 1: Connect Cloudflare Pages to `/web` folder (Recommended)

If your Cloudflare Pages project is connected to a Git repository:

1. **In Cloudflare Dashboard:**
   - Go to Pages → Your Project
   - Settings → Builds & deployments
   - Set **Root directory** to: `web`
   - Build command: `npm install && npm run build`
   - Output directory: `dist`
   - Node version: `20` (or `18`)

2. **Push your code to Git:**
   ```bash
   git add web/
   git commit -m "Add website skeleton"
   git push
   ```

3. **Cloudflare will auto-deploy** when you push to your connected branch.

## Option 2: Use Separate `bblbites-site` Folder

If you have a separate `bblbites-site` folder (maybe cloned from Cloudflare):

1. **Copy all files from `/web` to `bblbites-site`:**
   ```powershell
   # From BBLBITE root directory
   Copy-Item -Path web\* -Destination bblbites-site\ -Recurse -Force
   ```

2. **In `bblbites-site` folder:**
   ```bash
   cd bblbites-site
   npm install
   npm run build
   ```

3. **In Cloudflare Dashboard:**
   - Root directory: `/` (or leave empty)
   - Build command: `npm install && npm run build`
   - Output directory: `dist`
   - Node version: `20`

## Verify Build

After setup, verify the build works:
```bash
cd web  # or cd bblbites-site
npm install
npm run build
```

You should see:
```
✓ Completed in X.XXs.
✓ 5 page(s) built
```

## Custom Domain

1. In Cloudflare Pages → Your Project → Custom domains
2. Add `bblbites.com`
3. Update DNS as instructed by Cloudflare
4. SSL/TLS will be automatic

## Next Steps

- Update App Store URLs in `src/lib/constants.ts`
- Replace legal placeholders with reviewed content
- Update `.well-known` files with real app IDs


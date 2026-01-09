# BBLBITES Website (V1 Control Tower)

Static website built with Astro + TypeScript + TailwindCSS for Cloudflare Pages deployment.

## Routes

- `/` - Landing page
- `/download` - Smart download page with OS detection
- `/qr/[code]` - QR code resolver fallback page
- `/r/[slug]` - Public restaurant preview page
- `/legal/privacy` - Privacy policy
- `/legal/terms` - Terms of service
- `/support` - Support center

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deployment

See `README_DEPLOY.md` for Cloudflare Pages deployment instructions.


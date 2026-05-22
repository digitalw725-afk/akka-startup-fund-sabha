# Publish Akka Startup Fund Sabha (public site)

This is a **Vite + React** app. Hosting is **free static** — no server required.

## Before you publish

1. Open a terminal in this folder:
   `c:\Users\FAITH\Downloads\Akkafund\Akkafund\akka-startup-fund-sabha`
2. Install dependencies (once): `npm install`
3. Build: `npm run build`
4. The live site files are in the **`dist`** folder.

> **Note:** Login, grants, community join, and investor contact are stored in the **browser only** (`localStorage`). Each visitor has their own data until you add a real backend.

---

## Option A — Netlify Drop (fastest, no Git)

1. Run `npm run build`
2. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop)
3. Sign up / log in (free)
4. **Drag the entire `dist` folder** onto the page
5. Netlify gives you a URL like `https://random-name.netlify.app`
6. In **Site settings → Domain management** you can rename the subdomain or add a custom domain

For updates: build again and drag `dist` again (or connect GitHub later for auto-deploy).

---

## Option B — Vercel (good for custom domain)

1. Create a free account at [https://vercel.com](https://vercel.com)
2. Install Vercel CLI: `npm i -g vercel` (or use `npx vercel`)
3. In this project folder:
   ```bash
   npm run build
   npx vercel --prod
   ```
4. Follow the prompts (link to your Vercel account)
5. You get a public URL like `https://akka-startup-fund-sabha.vercel.app`

`vercel.json` in this repo already routes all pages to `index.html` (required for React Router).

---

## Option C — GitHub + Netlify or Vercel (auto-deploy on every push)

1. Install [Git](https://git-scm.com/download/win) and create a repo on [GitHub](https://github.com)
2. Push this project (do **not** commit `node_modules` or `dist` — they are in `.gitignore`)
3. On Netlify or Vercel: **Add new site → Import from GitHub**
4. Settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Every `git push` rebuilds and updates the live site

---

## Custom domain (optional)

After deploy on Netlify or Vercel:

1. Buy a domain (Namecheap, GoDaddy, Google Domains, etc.)
2. In your host’s **Domains** panel, add the domain and follow their DNS instructions
3. HTTPS is automatic

---

## Test production build locally

```bash
npm run build
npm run preview
```

Open the URL shown (usually `http://localhost:4173`) and click through `/grants`, `/investors`, `/blog/...` to confirm routes work.

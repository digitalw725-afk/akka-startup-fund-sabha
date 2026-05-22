# Upload this project to GitHub

Use the folder that contains `package.json`:

`c:\Users\FAITH\Downloads\Akkafund\Akkafund\akka-startup-fund-sabha`

`node_modules` and `dist` are ignored — they are **not** uploaded (good).

---

## Step 1 — Install Git (required once)

1. Download: [https://git-scm.com/download/win](https://git-scm.com/download/win)
2. Run the installer (defaults are fine).
3. **Close and reopen** Cursor / PowerShell so `git` works.

Check:

```powershell
git --version
```

---

## Step 2 — Create an empty repo on GitHub

1. Log in at [https://github.com](https://github.com)
2. Click **+** → **New repository**
3. Name example: `akka-startup-fund-sabha`
4. Leave it **empty** (no README, no .gitignore — this project already has them)
5. Click **Create repository**
6. Copy the repo URL, e.g. `https://github.com/YOUR_USERNAME/akka-startup-fund-sabha.git`

---

## Step 3 — Push from PowerShell

Open PowerShell in the project folder:

```powershell
cd "c:\Users\FAITH\Downloads\Akkafund\Akkafund\akka-startup-fund-sabha"

git init
git add .
git status
git commit -m "Initial commit: Akka Startup Fund Sabha site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/akka-startup-fund-sabha.git
git push -u origin main
```

Replace `YOUR_USERNAME` and the repo name with yours.

When prompted to sign in, use a **Personal Access Token** (not your GitHub password):

1. GitHub → **Settings** → **Developer settings** → **Personal access tokens** → **Tokens (classic)**
2. **Generate new token** → enable **repo**
3. Paste the token as the password when `git push` asks

---

## Easier option — GitHub Desktop (no terminal)

1. Install [GitHub Desktop](https://desktop.github.com/)
2. **File → Add local repository** → choose this folder
3. If asked to create a repo, confirm
4. Write summary: `Initial commit` → **Commit to main**
5. **Publish repository** → pick name and visibility (Public)

---

## After upload — connect Netlify / Vercel (optional)

On Netlify or Vercel: **Import from GitHub** → select this repo:

- **Build command:** `npm run build`
- **Publish directory:** `dist`

Every push to `main` can auto-update the live site. See [DEPLOY.md](./DEPLOY.md).

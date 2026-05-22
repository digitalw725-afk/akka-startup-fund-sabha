# Akka Startup Fund Sabha

A React + Vite site for founders to discover grants, investors, communities, and submit startup ideas.

## Features

- Grants discovery and apply flow
- Investors directory with contact-for-invest modal
- Community pages with join requests
- Founder register / login and dashboard (browser `localStorage` demo)
- Blog, About, Contact, and more

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Deploy

See [DEPLOY.md](./DEPLOY.md) for Netlify, Vercel, and custom domain steps.

## Tech stack

- React 19 + React Router
- Vite 8
- Tailwind CSS 4

## Note

Auth and form submissions are stored in the browser only until a backend is added.

# Yullin's Music Room

A cosy, illustrated one-page-feel site built with React + TypeScript + Vite.
The home page is a little room — click the desk, bed, or shelf to go to
Contact / Music / About.

## Requirements

- Node.js 20 or newer ([nodejs.org](https://nodejs.org))
- npm (comes with Node)
- git

## Getting started

```bash
npm install
npm run dev
```

Open the URL it prints (usually `http://localhost:5173`).

## Before you deploy — edit your links

Open `src/config/links.ts`. The music platform links are placeholders —
swap them for your real Apple Music / Spotify / YouTube Music artist
profile URLs:

```ts
export const musicLinks = {
  appleMusic: "https://music.apple.com/artist/REPLACE_ME",
  spotify: "https://open.spotify.com/artist/REPLACE_ME",
  youtubeMusic: "https://music.youtube.com/channel/REPLACE_ME",
};
```

The Instagram / email / TikTok links were pulled from your Contact page
design (`yullinyu_`, `yullinsy@gmail.com`, `@yullinseoyeon`) — double check
they're right, then leave them or update the same way.

## Project structure

```
src/
  assets/          optimized PNGs (the room, furniture, logos, etc.)
  config/
    links.ts       every external URL — edit here, not in the components
  components/
    HomeButton.tsx      the house icon that links back to "/"
    SubPageLayout.tsx   shared header/panel wrapper for About/Contact/Music
  pages/
    Home.tsx / .css     the room scene with the 3 clickable hotspots
    About.tsx           About page
    Contact.tsx / .css  Contact page + tappable Instagram/email/TikTok
    Music.tsx / .css    Music page + tappable platform logos
  App.tsx            routes
  main.tsx           React entry point, wraps App in BrowserRouter
  index.css          colors, fonts, global reset
```

### A note on the images

Your original exported SVGs were actually huge embedded screenshots (some
40MB+ each) — great for design, terrible for a live website. I re-rendered
each one at the resolution it's actually displayed on screen (2-3x for
retina sharpness) and compressed them, so `src/assets` is under 1MB total
instead of 130MB+. Visually they're the same; the site just loads fast.
Your original uploaded SVGs aren't part of this project — keep them
somewhere safe as your source design files.

### How the clickable areas work

Most of the art (the room, the furniture, the About/Contact panels, the
music platform logos) are transparent-background PNGs laid on top of each
other and positioned with percentages, so they scale together on any
screen size. The three furniture pieces and three platform logos are
wrapped in real links (`<Link>` / `<a>`), so they're clickable, keyboard
focusable, and readable by screen readers (via `aria-label`). On the
Contact page, the Instagram/email/TikTok text is baked into the image, so
there are three invisible tap targets positioned over those lines that
open Instagram, your email client, and TikTok.

If you ever redesign a page and the art shifts, the positions to tweak are
the percentage values in the matching `.css` file (e.g. `Home.css` for the
room, `Music.css` for the platform logos).

## Building for production

```bash
npm run build
```

Output goes to `dist/`. Preview it locally with:

```bash
npm run preview
```

## Deploying to yullin.me

The simplest option is **Vercel** (free, zero-config for Vite, easy custom
domains). Netlify works essentially the same way if you'd rather use that.

### Option A: Vercel

```bash
npm install -g vercel
vercel login
vercel          # first deploy, follow the prompts
vercel --prod   # promote to production
```

Then in the Vercel dashboard: your project -> **Settings -> Domains** -> add
`yullin.me` (and `www.yullin.me` if you want it too). Vercel will show you
the DNS records to add.

At your domain registrar (wherever you bought yullin.me), add the DNS
records Vercel gives you — typically:

- an `A` record for `yullin.me` -> the IP Vercel shows you, or
- a `CNAME` record for `www` -> `cname.vercel-dns.com`

DNS changes can take a few minutes to a few hours to propagate.

### Option B: Netlify

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

Then **Site settings -> Domain management -> Add a domain** -> `yullin.me`,
and add the DNS records Netlify gives you at your registrar.

Both `vercel.json` and `public/_redirects` are already included in this
project so that direct links like `yullin.me/music` work correctly
(without them, the server would 404 on any page but the home page).

## Git — pushing this to your repo

From inside this project folder:

```bash
git init                      # skip if you already ran this
git remote add origin <your-empty-repo-url>
git add .
git commit -m "Initial commit: Yullin's Music Room"
git branch -M main
git push -u origin main
```

If your empty repo already has a README or license file on the remote,
pull first so the histories don't conflict:

```bash
git pull origin main --allow-unrelated-histories
```
# SeoyeonPortfolio

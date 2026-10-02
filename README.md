# Lamont Digital — Website

Next.js (App Router) + TypeScript + plain CSS. No database, no CMS and no paid services. It builds to static files you can host for free.

---

## 1. Run it on your computer

You need **Node.js 20 or newer** (https://nodejs.org → download the LTS version).

```bash
cd lamont-digital
npm install        # first time only — downloads Next.js (~1–2 min)
npm run dev        # starts the site
```

Open **http://localhost:3000**. Changes you save appear instantly.
Stop the server with `Ctrl + C`.

Before deploying, check that the production build works:

```bash
npm run build      # creates the finished site in the /out folder
npm run preview    # optional: view the /out folder at http://localhost:3000
```

---

## 2. Where everything lives

```
app/
  layout.tsx          ← wraps every page (navbar, footer, font, SEO defaults)
  page.tsx            ← Home page
  work/page.tsx       ← Work page
  about/page.tsx      ← About page
  contact/page.tsx    ← Contact page
  not-found.tsx       ← 404 page
  globals.css         ← ALL styling (colors are at the very top)
components/           ← reusable pieces (Navbar, Footer, Button, cards, form…)
data/
  site.ts             ← email, booking link, socials, form service, proof strip
  services.ts         ← the 5 "What We Do" cards
  projects.ts         ← portfolio projects (Work page + Featured Work)
public/images/        ← your photos go here
```

**Most edits only touch the `data/` folder.**

---

## 3. Before you launch — checklist

- [ ] `data/projects.ts` — replace the 5 **sample** projects with real work
- [ ] `data/site.ts` — confirm the email address, add social links (replace `#`)
- [ ] `data/site.ts` — add a booking link (Calendly/Cal.com) if you have one
- [ ] `data/site.ts` — set up the contact form (see section 5)
- [ ] Add real photos (see section 4)
- [ ] `app/about/page.tsx` — rewrite the "Our Story" paragraphs and founder line in your own words
- [ ] `data/site.ts` — set `url` to your real domain

---

## 4. Adding your real photos

Put images in `public/images/`, then point the code at them. Paths start with `/images/…` (leave out `public`).

| Photo            | Save it as                           | Then edit                              |
| ---------------- | ------------------------------------ | -------------------------------------- |
| Home hero        | `public/images/hero.jpg`             | `app/page.tsx` → `src="/images/hero.jpg"` |
| About: studio    | `public/images/studio.jpg`           | `app/about/page.tsx` (Our Story `Photo`) |
| About: founder   | `public/images/founder.jpg`          | `app/about/page.tsx` (Founder `Photo`)   |
| Project shots    | `public/images/projects/name.jpg`    | `data/projects.ts` → `image: "/images/projects/name.jpg"` |

In each spot, change `src=""` to the path. While `src` is empty, a styled placeholder shows instead.

Tips:
- Export photos around **2000px wide** (hero) or **1600px** (projects), as JPG or WebP, under ~400 KB each.
  Static hosting doesn't resize images for you, so big files slow the site down.
- Landscape images work best everywhere except the founder photo (square).

---

## 5. The contact form

The form works immediately. With no form service set up, pressing **Send Message** opens the visitor's email app. The message comes pre-filled and addressed to you.

To get submissions straight to your inbox instead (free):

1. Sign up at https://formspree.io and create a form.
2. Copy its endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
3. Paste it into `data/site.ts` → `formEndpoint: "https://formspree.io/f/abcdwxyz"`.

That's all. The form will then send in the background and show a thank-you message.

---

## 6. Changing text, colors and projects

- **Text on a page:** open that page's file in `app/` and edit the words between the tags.
- **Services:** `data/services.ts`
- **Projects:** `data/projects.ts`. Copy a `{ … }` block to add one. `size: "large"` makes a wide card, and `featured: true` puts it on the home page.
- **Filters on the Work page:** `categories` in `data/projects.ts`
- **Colors / spacing:** the `:root` block at the top of `app/globals.css`
- **Navigation links:** `links` at the top of `components/Navbar.tsx`
- **Page titles for Google:** the `metadata` block at the top of each page file

---

## 7. Troubleshooting

| Problem | Fix |
| --- | --- |
| `npm: command not found` | Install Node.js from nodejs.org, then restart your terminal. |
| `Port 3000 is in use` | Another dev server is running. Close it, or use the URL Next.js prints (e.g. :3001). |
| Image doesn't show | The path must start with `/images/` (not `public/images/`) and match the filename exactly, including capitals and `.jpg` vs `.jpeg`. |
| `Failed to fetch font 'Inter Tight'` during build | The font downloads from Google at build time. Check your internet connection and try again. |
| Red TypeScript error after editing `data/` | Usually a missing comma or quote. Compare with the block above it. |
| Something looks stale | Stop the server, delete the `.next` folder, run `npm run dev` again. |

---

## 8. Put it on GitHub

1. Create an empty repo at https://github.com/new (e.g. `lamont-digital`). Don't add a README.
2. In the project folder:

```bash
git init
git add .
git commit -m "Lamont Digital website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/lamont-digital.git
git push -u origin main
```

(`node_modules`, `.next` and `out` are already ignored.)

---

## 9. Deploy for free (Vercel — recommended)

1. Go to https://vercel.com and sign in with GitHub.
2. **Add New → Project** → pick `lamont-digital` → **Deploy**. Vercel detects Next.js automatically.
3. You get a live URL in about a minute. Every `git push` redeploys automatically.
4. Custom domain: Project → **Settings → Domains** → add `lamontdigital.com` and follow the DNS steps.

**Alternatives (also free):**
- **Netlify / Cloudflare Pages:** connect the repo. Build command `npm run build`, output folder `out`.
- **Any static host:** run `npm run build` and upload the contents of the `out` folder.

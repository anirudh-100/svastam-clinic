# Svastam Skin & Hair Clinic

Modern website for [Svastam Skin & Hair Clinic](https://svastamskinandhairclinic.com) — a premium dermatology practice in Ashok Vihar, New Delhi, led by Dr. Neeharika Goyal.

Built with **Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + MongoDB**, with an embedded AI chatbot powered by Claude.

## Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 15 (App Router) + TypeScript |
| Styling | Tailwind CSS v4 (CSS-first config) |
| Animation | Framer Motion |
| Forms | React Hook Form + Zod |
| Database | MongoDB + Mongoose |
| Auth | JWT (admin) + bcryptjs |
| Email | Nodemailer |
| AI Chatbot | Anthropic Claude (`claude-sonnet-4-6`) |
| Icons | lucide-react |
| Deployment | Vercel (recommended) |

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.local.example .env.local
# then edit .env.local with real values

# 3. Run the dev server
npm run dev
# → http://localhost:3000

# 4. Type check
npm run typecheck

# 5. Production build
npm run build
npm start
```

### Required env vars (dev)

At minimum, to run the site locally:

- `NEXT_PUBLIC_SITE_URL` — e.g. `http://localhost:3000`
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — e.g. `919971328080`

Optional but recommended:

- `ANTHROPIC_API_KEY` — enables the AI chatbot (falls back gracefully without it)
- `MONGODB_URI` — enables lead persistence & chat logs (form still submits & emails without it)
- `SMTP_*` — enables lead notification emails

## Project layout

```
app/                  # Next.js App Router — pages & API routes
  api/chat/           # Chatbot endpoint (Claude)
  api/leads/          # Lead capture endpoint
  services/[slug]/    # Dynamic service detail pages
  layout.tsx          # Root layout with header/footer/chatbot/WhatsApp
  globals.css         # Tailwind v4 theme tokens
  sitemap.ts          # Generated sitemap.xml
  robots.ts           # Generated robots.txt
components/
  layout/             # Header, Footer, WhatsApp button, Logo
  sections/           # Hero, Stats, ServicesGrid, Testimonials, FAQ, CTA, etc.
  chatbot/            # Floating chat widget
  forms/              # Booking form
  ui/                 # Button, Input, Container, Accordion, JsonLd, Reveal
data/                 # Static content — services, testimonials, FAQs
lib/                  # mongodb, anthropic, email, auth, schemas, seo, clinic
models/               # Mongoose models — Lead, ChatLog, BlogPost, User
```

## Design system

The site uses a "Clinical Luxury" aesthetic:

| Token | Color |
|---|---|
| Primary (Teal) | `#0D7377` |
| Gold | `#C8A45A` |
| Rose | `#E8B4B8` |
| Cream | `#FAFAF8` |
| Charcoal | `#2D2D2D` |

Typography:
- **Headings**: Cormorant Garamond (serif, elegant)
- **Body**: DM Sans (clean, modern)

All design tokens are defined in `app/globals.css` via Tailwind v4's `@theme` directive.

## AI Chatbot

The chatbot is a floating widget in the bottom-right corner of every page. It uses Claude (`claude-sonnet-4-6`) with a clinic-specific system prompt defined in `lib/anthropic.ts`.

- Rate-limited (20 requests/minute per IP)
- Session messages persist in `sessionStorage`
- Conversations are optionally logged to MongoDB (`ChatLog` collection)
- Gracefully degrades to a WhatsApp fallback if the API is unavailable

## SEO

- Server-rendered for instant crawling
- Per-page metadata via `lib/seo.ts` → `buildMetadata()`
- JSON-LD structured data: `LocalBusiness`, `Physician`, `MedicalProcedure`, `FAQPage`, `AggregateRating` with `Review`
- Auto-generated `sitemap.xml` and `robots.txt`
- Open Graph + Twitter cards on every page

## Phase-2 roadmap

The current build is a complete public website + chatbot + lead capture. Deferred:

- Blog editor UI (model exists; listing/detail pages TBD)
- Admin panel (CRUD UI for leads, blog, chat logs — model/auth layer exists)
- Before/after gallery page
- Real clinic photography (placeholders currently used)

## Deployment

1. Push to GitHub
2. Import the repo on [Vercel](https://vercel.com)
3. Add env vars in Vercel project settings
4. Add a custom domain (`svastamskinandhairclinic.com`)
5. Create a MongoDB Atlas cluster and paste `MONGODB_URI`
6. Create an Anthropic API key at [console.anthropic.com](https://console.anthropic.com)

MongoDB Atlas free tier, Vercel free tier, and Anthropic pay-as-you-go are sufficient for clinic-scale traffic.

---

Built with care for real patients.

# Portfolio (Next.js 15 + Tailwind v4 + GSAP + Lenis)

## Run panna
1. `npm install`
2. `npm run dev` -> http://localhost:3000

## Content & Links maathanum na
- `data/content.ts` open pannunga: name, role, headline, email, phone, works, experiences, impact numbers, TV channels, posts, stickers, resumeData ellam inga dhaan irukku.

## Images edit / replace panna
Ella dummy images-um `public/images/` folder-la irukku:
- Hero Stickers: `sticker-marigold.jpg`, `sticker-elephant.jpg`, `sticker-nimbu-mirchi.jpg`, `sticker-chai.jpg`
- Featured Works: `work-vault.svg`, `work-b2c.jpg`, `work-detox.svg`, `work-masal.jpg`
- Footer Contact Cards: `contact-mail.svg`, `contact-whatsapp.svg`, `contact-resume.svg`

Unga own images add panna:
1. New image file-a `public/images/`-la podunga (`.jpg`, `.webp`, `.png`, `.svg`)
2. `data/content.ts`-la path update pannunga (example: `image: "/images/my-work.webp"`)

## Included Features
- Top festive Marigold Toran + interactive Nimbu-Mirchi (Lemon & Green Chilli) charms (`components/TopToran.tsx`)
- Responsive floating pill navbar with mobile menu drawer + active scrollspy (`components/Header.tsx`)
- Hero section with GSAP entrance, scroll parallax stickers, marigold experience badge & pauseable marquee (`components/Hero.tsx`)
- Featured Works with category filters, clip-path scroll reveals, and Case Study detail modal (`components/Works.tsx`)
- About & Experience timeline + brand badges (`components/About.tsx`)
- Impact in Numbers scroll-velocity skew marquee (`components/Impact.tsx`)
- Interactive Vibe Coding Retro CRT TV with 4 live animated Canvas channels, channel pad, play/pause, volume, SFX toggle, power button & Lab modal (`components/VibeTV.tsx`)
- Interactive Post Reader modal (`components/Posts.tsx`)
- Printable Interactive Resume modal (`components/ResumeDialog.tsx`) & Quick Contact Form modal + Copy Email (`components/ContactDialog.tsx`, `components/Footer.tsx`)

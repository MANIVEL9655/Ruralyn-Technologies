# Ruralyn Technologies website

Company website built with React + Vite, React Router and Tailwind CSS.
Prerender every route to static HTML for SEO. Keep all copy in `src/content.js`.

## Facts (use only these)

- Name: Ruralyn Technologies
- Tagline: Empowering Rural Talent Through Technology
- Motto: Learn. Connect. Grow.
- Founded 2026, Dindigul, Tamil Nadu 624703, India
- Phone: +91 85259 07437
- LinkedIn: https://www.linkedin.com/company/ruralyn-technologies/
- Tech Training: practical, job-focused technology skills for rural youth
- IT & Software Services: software solutions for clients
- Our Own Products: software we are developing ourselves
- Rural Tech Connect: our WhatsApp community that shares job openings

Never invent statistics, clients, testimonials, partners, team members, prices or
placement claims. Leave out any section that has no real content.

## Placeholders until the owner provides them

- `WHATSAPP_LINK`: Rural Tech Connect invite link
- `CONTACT_EMAIL`: where contact form messages go
- `src/assets/logo.svg`: use a text logo until a Ruralyn logo is supplied

Keep these in one config file. If a value is missing, hide the button instead of
shipping a dead link.

## Audiences

1. Rural job seekers on budget Android phones (main audience)
2. Businesses that need software or want to hire

## Design concept: "The Kolam Network"

A kolam is a Tamil pattern of dots joined by a flowing line. It is the one signature
visual: dots are people, the line is opportunity. Draw original SVG kolams with a
slightly hand-drawn line.

- Hero: scattered dots join into a full kolam over about 2 seconds, once.
- Learn / Connect / Grow: the same kolam at three stages: dots, joined, blooming.
- Elsewhere: small fragments only, never behind body text.

## Visual style

| Token | Value | Use |
|---|---|---|
| rice | #FAF7F0 | page background |
| forest | #08402C | dark sections, headings |
| green | #0E7A54 | buttons, links |
| terracotta | #B5482A | sparing accent |
| ink | #10231A | body text |
| leaf | #96E278 | only on forest, never as text on a light background |

- Fonts: Anek Latin and Anek Tamil (variable), JetBrains Mono for small labels.
  Self-host subsetted files.
- Hero headline: `clamp(2.75rem, 9vw, 7.5rem)`, tight line height, left-aligned.
- Flat colour, thin borders, strong spacing.
- Avoid: purple or blue gradients, glass cards, floating blobs, three identical icon
  cards, stock photos, emoji icons, generic circuit lines.

## Homepage

1. Header: logo, Training, Services, Products, Community, Contact, English/Tamil toggle
2. Hero: tagline, one-line mission, buttons "Find training & jobs" and "Build software with us"
3. Statement: "Talent is everywhere. Opportunity isn't, yet." on full-width forest, very large type
4. Bento grid: Training (largest), Software Services, Our Products, Rural Tech Connect.
   Each tile has a title, one line and one link. Phone order must match reading order.
5. Learn. Connect. Grow. as a three-stage scroll story
6. Rural Tech Connect: simple explanation and a "Join on WhatsApp" button
7. For businesses: short pitch and a contact button
8. Contact: tap-to-call, WhatsApp, and a form with name, phone, interest and message only
9. Footer: address, links, LinkedIn, copyright 2026

Other routes: `/training`, `/services`, `/products`, `/community`, `/contact`, and a friendly 404.

## Motion

- CSS transitions and scroll-driven animation. Animate only transform, opacity and the
  kolam line's stroke-dashoffset.
- Content must be visible if animation is unsupported.
- Respect `prefers-reduced-motion`. No parallax, autoplay video or WebGL.

## Quality bar

- LCP under 2.5s on slow 4G, initial JS under 120 KB gzipped, Lighthouse 95+
- WCAG 2.2 AA, visible focus, touch targets at least 44px, semantic HTML
- Correct `lang` attribute and comfortable line height for Tamil. Mark Tamil copy for
  native review.
- Unique titles, meta descriptions, Open Graph tags, Organization JSON-LD, sitemap.xml
- No horizontal scroll at 360, 768 and 1440px

## How to work

1. Start with colour tokens, type scale, kolam SVG and hero only. Compare them with the
   Avoid list, improve them, then stop and show the owner.
2. After approval, build the remaining homepage sections, then the other routes.
3. Run `npm run build` and fix all errors before saying a step is done.
4. Never commit secrets or `.env` files.

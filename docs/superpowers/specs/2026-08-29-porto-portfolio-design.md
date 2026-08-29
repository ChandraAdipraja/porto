# Porto Portfolio Design — 2026-08-29

## Overview
Personal portfolio single-page website for a Vite + React + Tailwind + neobrutalism.dev + framer-motion stack. Goal: memorable showcase for profile (not corporate ATS), optimized for localhost-first development, colorful neobrutalism style, smooth scroll anchors, easy content editing via a single data file.

- **Location:** `D:\Coding\porto` (currently empty)
- **Path:** Architectural (new project, no existing flow to modify)
- **Approach chosen:** A — Vite Minimal Single Page, Static Data (YAGNI). B (Next.js SSG) and C (Headless CMS) deferred to v2.
- **Language:** English
- **Deployment v1:** localhost (`npm run dev` → `localhost:5173`); build to `dist/` ready for Vercel/Netlify later.

## Goals
- Jumbotron/Hero with image, greeting, Download CV button
- About section (placeholder bio + stats)
- Skills section (placeholder grid)
- Projects section (4 realistic example cards with title, image, description, tags, links)
- Contact section (simple display, no form backend)
- Neobrutalism visual identity via `neobrutalism.dev`, bold colorful palette, A+B light animation mix.

## Non-Goals (v1)
- No dark mode
- No separate project detail routes (`/projects/[id]`)
- No contact form backend (no Formspree/EmailJS)
- No CMS / Markdown loader
- No i18n / bilingual
- No SSR/SSG SEO beyond basic title/meta

## Architecture

### Stack
- Vite + React 18 (HMR, fast build vs CRA)
- Tailwind CSS v3 (utility styling)
- neobrutalism.dev components: `Button`, `Card`, `CardContent`, `Badge` (thick borders, hard shadows)
- framer-motion (scroll reveals, hover springs, stagger)
- lucide-react (icons)
- No router, no backend, no env vars.

### Runtime Model
SPA single-page scroll in `App.jsx` composing 7 section components sequentially. Sticky Navbar with anchor links (`#about`, `#skills`, `#projects`, `#contact`) + smooth scroll (`scroll-behavior: smooth` + JS offset for sticky header). Active link highlighted via `IntersectionObserver` inside Navbar. Data flows top-down from `src/data.js` to section props.

### Build / DX
- `npm run dev` → Vite dev server
- `npm run build` → static `dist/` + assets in `public/`
- Assets: `public/profile.jpg`, `public/cv.pdf`, `public/project1-4.jpg`, `public/placeholder.jpg`

## Page Structure & Layout

### Navbar (sticky, `border-b-4 border-black`, `bg-white`)
- Left: Logo "PORTO." (font-black uppercase)
- Center: Anchor links About / Skills / Projects / Contact
- Right: CV button (primary neobrutalism)
- Mobile: hamburger → slide-down panel with same links + CV button
- Active state: underline + bg tint via scroll-spy

### Hero / Jumbotron (`bg-[#FFDE59]`, `border-b-4 border-black`, min-h-screen, `py-20`)
- 2-column: Left (headline "Hello — I'm Your Name" + role subtitle + 2 CTAs: Download CV + View Projects anchor + social icon row), Right (image card: `profile.jpg` with `border-4 border-black`, `shadow-[8px_8px_0px_0px_#000]`, `rotate-[2deg]`, sticker Badge "Available for Work")
- Decorative absolutely positioned shapes (star, squiggle, dots)
- Load animation: stagger 0.1s per child, spring on image card

### About (`bg-white`)
- Top: marquee ticker (`About * About * ...`) with `border-y-4`
- 2-col: Left bio (2 placeholder paragraphs), Right: 3 StatCards (`bg-[#7BF1A8]`, `bg-[#FF82AC]`, `bg-[#6EC1FF]`) with big value + label; or timeline/fun-facts list. `whileInView` fade-up per card.

### Skills (`bg-[#7BF1A8]` / mint)
- Header + grid: `grid-cols-2 md:grid-cols-3 lg:grid-cols-4` gap-4
- 8–12 skill pills as Badge/Card: `bg-white`, `border-[3px] border-black`, `shadow-[4px_4px_0px_0px_#000]`, icon + name, optional level bar. Hover lifts `-2px`.

### Projects (`bg-[#FFDFEB]` / light pink)
- Header + optional filter tabs (All / Frontend / UI) — v1 static, no filtering logic required if not needed
- Grid: `grid-cols-1 md:grid-cols-2` gap-6, 4 cards
- `ProjectCard`: image top (`h-48 object-cover border-b-4 border-black`), body: title (font-black), tags (Badge purple/orange/blue), description (2 lines), footer: 2 Buttons (Demo primary, GitHub outline). Hover: card `y:-4`, shadow deepens to `8px`. Scroll stagger `delay: i*0.1`.

### Contact (`bg-[#B8A9FF]` / purple)
- Center large CTA Card (`bg-white`, `border-4`, `shadow-[8px_8px_0px_0px_#000]`): "Let's Work Together" headline + email display + copy button + social Buttons (GitHub/LinkedIn/IG/Email) as neobrutalism Buttons with icons + `mailto:` CTA. Confetti dot decoration. No form.

### Footer (`bg-black text-white`, `border-t-4 border-black`)
- Copyright + "Built with Vite + neobrutalism.dev" + small social links

Shared layout: `max-w-7xl mx-auto px-6 py-20`, sections alternating palette from approved set (yellow/corals/mint/orange/purple/blue/pink/white/black) for rhythm.

## Components & Interfaces

### neobrutalism.dev primitives (use directly)
- `Button` — all CTAs. Variants: primary `bg-[#FF6B6B]` or `bg-[#FFDE59]` with `border-2 border-black` + hard shadow.
- `Card`, `CardContent` — Project cards, StatCards, Skill tiles, Contact CTA
- `Badge` — Skill tags, project tech stacks

### Custom components (isolation: props-only, no sibling knowledge, 80–150 lines max)

| Component | File | Props | Dependencies | Purpose |
|---|---|---|---|---|
| `Navbar` | `src/components/Navbar.jsx` | `{links, cvUrl}` or reads from data | `data.navLinks`, IntersectionObserver | Sticky nav + mobile menu + scroll-spy |
| `Hero` | `src/components/Hero.jsx` | `{name, role, image, cvUrl, socials}` | framer-motion, lucide | Jumbotron with CTAs + image card |
| `About` | `src/components/About.jsx` | `{bio, stats}` | `Marquee` subcomponent | Bio + stats display |
| `Skills` | `src/components/Skills.jsx` | `{skills}` | Badge | Skill grid |
| `Projects` | `src/components/Projects.jsx` | `{projects}` | `ProjectCard` | Grid wrapper with stagger |
| `ProjectCard` | `src/components/ProjectCard.jsx` | `{id,title,image,description,tags,links}` | Badge, Button, framer-motion | Isolated project unit |
| `Contact` | `src/components/Contact.jsx` | `{email, socials}` | Button, clipboard API | Display + mailto + copy |
| `Footer` | `src/components/Footer.jsx` | — | — | Static footer |
| `Marquee` | `src/components/Marquee.jsx` | `{text}` | — | Ticker tape |

Testability: Each section renders with mock props; `ProjectCard` is the primary unit test target.

## Data Model

### `src/data.js` (single source of truth)
```js
export const navLinks = [{label:"About",href:"#about"}, ...];
export const hero = { name:"Your Name", role:"Frontend Developer — Neobrutalism Enthusiast", image:"/profile.jpg", cv:"/cv.pdf", socials:[...] };
export const about = { bio:["Paragraph 1 placeholder...","Paragraph 2..."], stats:[{label:"Years",value:"3+"},{label:"Projects",value:"20+"},{label:"Clients",value:"10+"}] };
export const skills = [
  {name:"React", icon:"atom", bg:"#FFDE59"},
  {name:"Tailwind", icon:"palette", bg:"#7BF1A8"},
  // ... 10-12 total
];
export const projects = [
  {id:1, title:"E-Commerce Dashboard", image:"/project1.jpg", description:"Admin dashboard with charts, orders and inventory — built with React + Recharts.", tags:["React","Tailwind","Recharts"], links:{demo:"#", github:"#"}},
  {id:2, title:"Museum Explorer Three.js", image:"/project2.jpg", description:"Interactive 3D museum navigation using Three.js and custom shaders.", tags:["Three.js","Vite"], links:{demo:"#", github:"#"}},
  {id:3, title:"Laundry POS System", image:"/project3.jpg", description:"Point-of-sale for laundry service with transactions and receipts.", tags:["React","Node.js"], links:{demo:"#", github:"#"}},
  {id:4, title:"DBD Spread Prediction", image:"/project4.jpg", description:"Data viz dashboard predicting dengue spread with map layers.", tags:["D3.js","Python"], links:{demo:"#", github:"#"}},
];
export const contact = { email:"hello@example.com", socials:[{name:"GitHub",url:"#",icon:"github"},{name:"LinkedIn",url:"#",icon:"linkedin"},{name:"Instagram",url:"#",icon:"instagram"}] };
```
- **Placeholder policy:** About/Skills generic placeholders are fine (user will replace). Projects must be realistic example content (titles above, not "Project 1" lorem ipsum).
- **Assets:** Placeholder images wired to `public/placeholder.jpg` fallback; user drops `profile.jpg`, `project1-4.jpg`, `cv.pdf` later.

## Styling, Animation & Responsiveness

### Palette (approved colorful set)
- Base: `#FFFDF5` (off-white) + `#000` borders
- Accents: Yellow `#FFDE59`, Coral `#FF6B6B`, Mint `#7BF1A8`, Orange `#FF9F45`, Purple `#B8A9FF`, Blue `#6EC1FF`, Pink `#FF82AC`
- Assign per section/card rotation for vibrancy.

### Neobrutalism tokens
- Borders: `border-[3px]` / `border-4 border-black`
- Shadows: card `shadow-[6px_6px_0px_0px_#000]` / `shadow-[8px_8px_0px_0px_#000]`, badge `shadow-[4px_4px_0px_0px_#000]`
- Hover: `hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_0px_#000]` 150ms
- Radius: `rounded-xl` to `rounded-2xl` (maintain neobrutalism.dev default)
- Typography: Space Grotesk or DM Sans (Google Fonts), headings `font-black uppercase tracking-tight`, body `font-medium`

### Animation (framer-motion, A+B light)
- Page: Navbar fade-in, Hero stagger `staggerChildren:0.1`
- Sections: `initial:{opacity:0,y:30} whileInView:{opacity:1,y:0} viewport:{once:true, margin:"-80px"} transition:{duration:0.5, ease:"easeOut"}`
- Cards: stagger `delay: i*0.08`
- Hovers: `whileHover:{y:-4}` + spring `stiffness:400, damping:15`
- Respect `prefers-reduced-motion` (disable scroll transforms if set)

### Responsiveness (mobile-first Tailwind)
- Breakpoints: default 1-col, `md:2-cols`, `lg:3-4-cols`
- Hero: stacks to `flex-col` on mobile (image below text)
- Navbar: hamburger `<768px` (md breakpoint)
- Images: `w-full h-auto` with fixed aspect for cards

## File Structure
```
porto/
 index.html
 vite.config.js
 tailwind.config.js
 postcss.config.js
 package.json
 public/
  profile.jpg            # placeholder, user replaces
  cv.pdf                 # placeholder, user replaces
  project1.jpg .. project4.jpg
  placeholder.jpg
 src/
  main.jsx
  App.jsx                # composes sections + Navbar/Footer
  index.css              # @tailwind base/components/utilities + font import
  data.js                # all content
  components/
   Navbar.jsx
   Hero.jsx
   About.jsx
   Skills.jsx
   Projects.jsx
   ProjectCard.jsx
   Contact.jsx
   Footer.jsx
   Marquee.jsx
 docs/
  superpowers/specs/2026-08-29-porto-portfolio-design.md (this file)
```

## Data Flow & Error Handling

### Data Flow
`data.js` → `App.jsx` imports → spreads props to section components → rendering. No fetching, no API, no async. Build-time static. Anchor navigation via `href="#id"` + `scrollIntoView({behavior:"smooth"})` with offset for sticky header.

### Error Handling (lightweight)
- **Images:** `onError` → swap to `/placeholder.jpg` (ProjectCard + Hero)
- **CV missing:** `<a download>` will 404; `Hero` checks `fetch(cv, {method:"HEAD"})` on click; if 404 show toast/inline "CV coming soon — add file to public/cv.pdf"
- **Clipboard:** `navigator.clipboard.writeText` with fallback to `window.prompt("Copy email:", email)` if denied
- **Empty data:** If `projects.length===0` show "Projects coming soon" empty card; skills/about have defaults so not empty

### Accessibility
- Semantic sections with `id`, `aria-label`, alt text for images
- Keyboard focus styles preserved, neobrutalism borders aid visibility
- Color contrast checked for black-on-yellow/mint etc.

## Testing Strategy
- **v1 manual:** Visual check across 375px, 768px, 1280px; Lighthouse perf ≥90, a11y ≥95; verify scroll-spy, hamburger, hover lifts, CV download, mailto/copy.
- **Future automated (v2):** Vitest + React Testing Library for `ProjectCard` (renders title/tags/links, fallback image) and `Navbar` scroll-spy. Not required for v1.

## Risks & Mitigations
- **neobrutalism.dev version drift:** Pin version in `package.json`, wrap primitives in thin local components to isolate breaking changes.
- **Framer-motion perf on low devices:** Use `viewport:{once:true}` + disable transforms if `prefers-reduced-motion`.
- **Image weight:** Recommend optimizing placeholder/project images to <300KB, using `loading="lazy"` for below-fold sections.

## Future Upgrades (not in scope)
- Migrate to Next.js for SEO/image optimization (Approach B)
- Add CMS (Sanity/Contentful) for non-dev content edits (Approach C)
- Project detail modals/routes
- Dark mode, i18n, contact form backend
- All designed as additive; component boundaries preserved.

## Approval
- Approach A approved 2026-08-29 by owner.
- Sections 1–6 approved in chat before spec. No implementation begins until this spec is reviewed.
- Next step after spec approval: invoke `writing-plans` skill to create implementation plan.


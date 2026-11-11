# Portfolio Project Manual

## Project Overview

**Retro-Futuristic Terminal Portfolio** — A distinctive developer portfolio built with React 19 + Vite, featuring a CRT terminal aesthetic with phosphor green/amber accents.

**Live at:** http://localhost:5173 (dev) | Build output: `dist/`

---

## Visual Design System (Retro-Futuristic Anchor)

### Anchor Commitment
- **Surface:** Pitch `#0A0014` (near-black with blue undertone)
- **Display Font:** VT323 (CRT bitmap)
- **Body Font:** IBM Plex Mono (terminal)
- **Primary Accent:** Phosphor Green `#00FF41`
- **Secondary Accent:** Amber `#FFB000`
- **Texture:** CRT scanlines globally via `body::before` (2px repeating gradient)
- **Glow:** Phosphor text-shadow on all interactive elements
- **No:** rounded corners, soft shadows, modern sans-serifs, warm paper tones

### CSS Custom Properties (in `src/Styles.css`)
```css
:root {
  --bg: #0A0014;
  --bg-elevated: #120024;
  --fg: #E8FFE8;
  --fg-muted: #6AFF6A;
  --accent-primary: #00FF41;
  --accent-secondary: #FFB000;
  --border: #00FF41;
  --border-dim: #004400;
  --card: #120024;
  --card-hover: #1A0033;
}
```

### Key Visual Components
1. **Global Scanlines** — `body::before` with repeating-linear-gradient
2. **Vignette** — `body::after` radial gradient
3. **Phosphor Glow Classes** — `.glow`, `.glow-green`, `.glow-amber`
4. **Terminal Cursor Blink** — `@keyframes cursor-blink`
5. **Typewriter Effect** — `@keyframes typewriter` with steps()
6. **Boot Sequence** — Staggered line reveal animation
7. **Chromatic Aberration** — `.chromatic` class for glitch text
8. **Reduced Motion** — Full `@media (prefers-reduced-motion: reduce)` support

---

## Architecture

### Data Layer (`src/data/`) — Single Source of Truth

| File | Exports | Purpose |
|------|---------|---------|
| `Projects.jsx` | `projects[]`, `getProjectById()`, `getFeaturedProjects()` | All project data with metadata |
| `Skills.jsx` | `skills[]`, `skillCategories[]`, `getSkillsByCategory()` | Technical skills with proficiency levels |
| `Experience.jsx` | `experience[]` | Work history with highlights & skills |
| `Education.jsx` | `education[]` | Academic credentials |
| `PersonalInfo.jsx` | `personalInfo` | Identity, contact, bio, avatar path |

**Rule:** Never duplicate data in components. Import from `src/data/`.

### Component Layer (`src/components/`)

| Component | Page(s) | Description |
|-----------|---------|-------------|
| `Navigation.jsx` | All (via RootLayout) | Fixed header with VT323 nav links |
| `Footer.jsx` | All (via RootLayout) | Copyright + social links |
| `Hero.jsx` | Home | Boot sequence, typewriter name, avatar ring |
| `Skills.jsx` | Home | Tag-style skills grouped by category |
| `FeaturedProjects.jsx` | Home | 3 featured project cards |
| `AboutPreview.jsx` | Home | Teaser linking to /about |
| `CTA.jsx` | Home | Collaboration call-to-action |
| `ProjectCard.jsx` | Projects, FeaturedProjects | Full project display with tech badges |
| `ProjectList.jsx` | Projects | Grid of all projects |
| `PersonalInfo.jsx` | About | Bio, avatar, quick stats |
| `Education.jsx` | About | Timeline-style education cards |
| `Experience.jsx` | About | Timeline-style experience cards |
| `TechnicalSkills.jsx` | About | Progress-bar skill proficiency |
| `ContactInfo.jsx` | Contacts | 4 endpoint cards (email, github, linkedin, location) |
| `ContactForm.jsx` | Contacts | Mailto generator + copy-to-clipboard |

### Page Layer (`src/pages/`)

| Page | Route | Components |
|------|-------|------------|
| `Home.jsx` | `/` | Hero, Skills, FeaturedProjects, AboutPreview, CTA |
| `About.jsx` | `/about` | PersonalInfo, Education, Experience, TechnicalSkills |
| `Projects.jsx` | `/projects` | ProjectList |
| `Contacts.jsx` | `/contacts` | ContactInfo, ContactForm |
| `NotFound.jsx` | `*` | 404 terminal screen |

### Layout (`src/layouts/RootLayout.jsx`)
- Wraps all pages with Navigation + Footer
- Provides `#main-content` anchor for skip links
- Sets `pt-20` for fixed header clearance

---

## Contact Form Implementation

**No backend required.** Uses `mailto:` with pre-filled parameters:

```javascript
const generateMailtoLink = () => {
  const { name, email, subject, message } = formData;
  const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
  const params = new URLSearchParams({
    subject: subject || `Portfolio Contact from ${name}`,
    body,
  });
  return `mailto:${personalInfo.email}?${params.toString()}`;
};
```

**Features:**
- Opens default mail client with pre-filled message
- "Copy Mailto" button copies link to clipboard
- Client-side validation (required fields, email format)
- Status feedback: idle → transmitting → sent/failed/copied

---

## Accessibility

- Semantic HTML5 (`<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`, `<article>`)
- ARIA labels on all interactive elements
- `aria-labelledby` on all sections matching heading IDs
- Focus-visible outlines (2px accent-primary)
- Reduced motion: disables all animations/transitions
- Color contrast: phosphor green on pitch passes WCAG AA
- Keyboard navigable: all links/buttons reachable via Tab

---

## Content Discipline (Frontend-Design Skill)

**No fabrication. No filler. No themed standard copy.**

| Forbidden | Applied |
|-----------|---------|
| Fake telemetry (`BUILD 8.2.0-rc3`) | Real project data only |
| Mono-caps filler (`SECURE OPERATOR AUTH`) | Authored content: "SYSTEM ONLINE", "TRANSMISSION PROTOCOL" |
| Themed replacements (`Authenticate Session`) | Standard copy: "Contact", "Submit", "Send" |
| Unicode glyph icons | No icons — text labels only |
| AI-slop register | Terminal voice: precise, functional |

---

## Commands

```bash
# Development
npm run dev          # Start dev server (port 5173)

# Quality
npm run lint         # ESLint (no warnings allowed)

# Production
npm run build        # Output to dist/
npm run preview      # Preview production build
```

---

## Adding New Content

### New Project
Edit `src/data/Projects.jsx`:
```javascript
{
  id: 'unique-id',
  title: 'Project Title',
  description: 'One-sentence summary for cards.',
  longDescription: 'Detailed paragraph for future detail view.',
  technologies: ['React', 'Node.js', '...'],
  github: 'https://github.com/...',
  demo: 'https://demo.url', // or null
  featured: false, // true = shows on Home
  year: 2025,
}
```

### New Skill
Edit `src/data/Skills.jsx`:
```javascript
{ name: 'New Tech', level: 80, category: 'framework' },
// Categories: language, framework, database, backend, tool, library, architecture
```

### New Experience
Edit `src/data/Experience.jsx`:
```javascript
{
  id: 'unique-id',
  role: 'Title',
  company: 'Company Name',
  period: 'Jan 2024 – Dec 2024',
  description: 'Paragraph...',
  highlights: ['Achievement 1', 'Achievement 2'],
  skills: ['React', 'TypeScript'],
}
```

### New Education
Edit `src/data/Education.jsx`:
```javascript
{
  id: 'unique-id',
  degree: 'Degree Name',
  institution: 'School',
  period: '2020 – 2024',
  description: 'Focus areas...',
  highlights: ['Highlight 1', 'Highlight 2'],
}
```

---

## Visual Design Rules (Token Fidelity)

**Never add:**
- Rounded corners (`rounded-*`)
- Soft shadows (`shadow-*`)
- Warm colors (cream, beige, warm gray)
- Modern sans-serifs (Inter, System UI, etc.)
- Non-terminal icons
- Gradients other than scanline/vignette/accent overlays

**Always use:**
- `font-[VT323]` for headings
- `font-[IBM_Plex_Mono]` for body
- `--accent-primary` (green) for primary actions
- `--accent-secondary` (amber) for secondary actions
- `border` (1px) not `shadow` for elevation
- `glow` / `glow-green` / `glow-amber` for emphasis

---

## GLOSSARY.md

See `GLOSSARY.md` for controlled vocabulary, naming conventions, and domain definitions. Update when adding new concepts.

---

## Deployment

```bash
npm run build
# Deploy dist/ to:
# - Vercel (connect repo, auto-detects Vite)
# - Netlify (build: npm run build, publish: dist)
# - GitHub Pages (use actions)
# - Any static host
```

**No environment variables required.** Fully static.

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Font not loading | Check network tab for fonts.googleapis.com; add `preconnect` in index.html |
| Scanlines too heavy | Reduce opacity in `body::before` (currently 0.6) |
| Build fails on import | Check case-sensitive paths (Windows vs Linux) |
| Contact form doesn't open mail | Browser needs default mail handler configured |
| Animations lag | `prefers-reduced-motion` disables all; check CSS media query |

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-11-11 | Initial Retro-Futuristic rebuild: unified data layer, terminal aesthetic, mailto contact, accessibility, GLOSSARY.md |

---

## References

- **Frontend-Design Skill:** `~/.claude/skills/frontend-design/SKILL.md` (Retro-Futuristic anchor)
- **Ponytail Skill:** `~/.claude/skills/ponytail/skills/ponytail/SKILL.md` (minimal changes)
- **Matt Pocock Skills:** `~/.claude/plugins/cache/claude-plugins-official/mattpocock-skills/1.3.1/skills/` (codebase-design, domain-modeling)
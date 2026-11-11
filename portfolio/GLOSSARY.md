# Glossary

This document defines the domain language for the portfolio project. All code, components, and documentation should use these terms consistently.

---

## Core Concepts

### Project
A complete software work product with a defined scope, technology stack, and outcome.
- **Attributes**: id, title, description, longDescription, technologies[], github, demo, featured, year
- **Invariants**: Every project must have a unique id and title. Featured projects are a subset shown on the home page.

### Skill
A technical capability with measurable proficiency.
- **Attributes**: name, level (0-100), category
- **Categories**: language, framework, database, backend, tool, library, architecture
- **Invariants**: Level represents self-assessed proficiency percentage. Categories are controlled vocabulary.

### Experience
A professional role with time-bounded duration.
- **Attributes**: id, role, company, period, description, highlights[], skills[]
- **Invariants**: Period must be parseable as a date range. Highlights are concrete achievements.

### Education
An academic credential.
- **Attributes**: id, degree, institution, period, description, highlights[]
- **Invariants**: Period must be parseable as a date range.

### PersonalInfo
Identity and contact information for the portfolio owner.
- **Attributes**: name, title, tagline, bio, email, github, linkedin, location, avatar

---

## UI Concepts

### Section
A top-level content block within a page, typically corresponding to a `<section>` element with an `aria-labelledby`.

### Card
A contained content unit with border, padding, and hover elevation. Used for projects, experience entries, education entries, contact endpoints.

### Badge
A small inline label for metadata (technology tags, proficiency indicators, status flags).

### Navigation Item
A link in the primary navigation bar. Controlled vocabulary: HOME, ABOUT, PROJECTS, CONTACT.

### Primary Action
A prominent call-to-action button (TRANSMIT, VIEW PROJECTS, INITIATE CONTACT).

### Secondary Action
A less prominent action button (COPY MAILTO, ALL PROJECTS, READ FULL PROFILE).

---

## Technical Terms

### Mailto Link
A `mailto:` URI with pre-filled subject and body parameters. Used as the primary contact mechanism (no backend required).

### CRT Scanlines
A visual texture overlay simulating cathode-ray tube display artifacts. Applied globally via `body::before`.

### Phosphor Glow
Text shadow effect simulating phosphor persistence on monochrome monitors. Colors: green (`#00FF41`), amber (`#FFB000`).

### Terminal Boot Sequence
Animated initialization text displayed on first load, simulating system startup.

### Typewriter Effect
Character-by-character text reveal animation for the hero name.

---

## Controlled Vocabulary

### Navigation Labels
- HOME
- ABOUT
- PROJECTS
- CONTACT

### Section Headers
- TECHNICAL SPECIFICATIONS
- SELECTED WORK
- USER PROFILE
- COLLABORATION REQUEST
- EDUCATION
- WORK HISTORY
- CONNECTION ENDPOINTS
- TRANSMISSION PROTOCOL
- PORTFOLIO

### Skill Categories
- LANGUAGES
- FRAMEWORKS
- DATABASES
- BACKEND
- TOOLS
- LIBRARIES
- ARCHITECTURE

### Status Labels
- FEATURED
- LIVE DEMO
- GITHUB

---

## Naming Conventions

| Concept | Format | Example |
|---------|--------|---------|
| Component files | PascalCase.jsx | `ProjectCard.jsx` |
| Data files | PascalCase.jsx | `Projects.jsx` |
| Page files | PascalCase.jsx | `About.jsx` |
| Layout files | PascalCase.jsx | `RootLayout.jsx` |
| CSS custom properties | kebab-case | `--accent-primary` |
| CSS utility classes | kebab-case | `.glow-green` |
| Data keys | camelCase | `longDescription` |
| Export names | PascalCase | `export const projects` |

---

## Decision Records (ADRs)

See `docs/adr/` for architectural decision records.
# IBM Bob IDE — BobSync Frontend Build Prompt

---

## YOUR ROLE

You are a senior frontend engineer working on a **hackathon demo project** called **BobSync**. Your sole responsibility is to **build a world-class frontend landing page and demo UI** for this project. You must not touch, modify, refactor, or break any backend logic. All backend systems are complete, tested, and production-ready.

---

## ⛔ ABSOLUTE CONSTRAINTS — READ FIRST

Before writing a single line of code, internalize these non-negotiable rules:

- **DO NOT modify** any file inside `src/lib/`, `src/tools/`, `src/server.ts`, or `src/config.ts`
- **DO NOT refactor** the MCP server, encryption logic, compression logic, or GitHub Gist integration
- **DO NOT change** `package.json` dependencies in ways that affect the backend build (`tsc`, `vitest`, `tsx`)
- **DO NOT alter** any test files inside `tests/`
- **DO NOT rename** or move any existing `src/` files
- **DO NOT break** the `npm run build`, `npm run dev`, or `npm test` scripts
- **ONLY create or modify** files that are purely frontend: HTML, CSS, JavaScript/TypeScript UI files, React components, and static assets
- **ONLY add** new frontend dependencies that are isolated to the frontend build pipeline

If you are ever unsure whether a change touches backend logic, **do not make it**. Ask instead.

---

## PROJECT CONTEXT

### What is BobSync?

**BobSync** is a cross-device context synchronization tool for **IBM Bob Shell** — the AI pair-programming assistant. It was built for the **IBM Bob Hackathon on lablab.ai** by **Team Sasti Masti**.

IBM Bob Shell creates local checkpoint files at `~/.bob/tmp/<project_hash>/checkpoints/` that store full conversation history, project decisions, and accumulated AI context. When a developer switches devices, Bob loses all of this context and starts from zero — a major productivity drain.

BobSync solves this by:
1. **Reading** Bob's checkpoint files
2. **Compressing** them (~70% size reduction via tar.gz)
3. **Encrypting** with AES-256-GCM using a user passphrase (key never leaves the device)
4. **Uploading** to a private GitHub Gist, tagged by the project's git remote URL
5. **Restoring** on any device with a single pull command

The entire flow is invoked via two Bob Shell commands: `/sync-push` and `/sync-pull`.

---

## REPOSITORY STRUCTURE

Inspect the repository carefully before building. Here is the confirmed structure:

```
ibm-hackaton-bob-sync-main/
├── src/
│   ├── server.ts              ← MCP server entrypoint (DO NOT TOUCH)
│   ├── config.ts              ← Config loader (DO NOT TOUCH)
│   ├── lib/
│   │   ├── checkpoints.ts     ← Reads Bob checkpoint files (DO NOT TOUCH)
│   │   ├── compress.ts        ← tar.gz compression (DO NOT TOUCH)
│   │   ├── crypto.ts          ← AES-256-GCM encryption (DO NOT TOUCH)
│   │   ├── errors.ts          ← Custom error types (DO NOT TOUCH)
│   │   ├── formatToolError.ts ← Output formatting (DO NOT TOUCH)
│   │   ├── gist.ts            ← GitHub Gist API client (DO NOT TOUCH)
│   │   ├── prerequisites.ts   ← Prerequisite checker (DO NOT TOUCH)
│   │   └── projectId.ts       ← Project ID resolver (DO NOT TOUCH)
│   └── tools/
│       ├── syncPush.ts        ← Push tool logic (DO NOT TOUCH)
│       ├── syncPull.ts        ← Pull tool logic (DO NOT TOUCH)
│       ├── listCheckpoints.ts ← List tool logic (DO NOT TOUCH)
│       └── syncStatus.ts      ← Status tool logic (DO NOT TOUCH)
├── tests/                     ← All test files (DO NOT TOUCH)
├── package.json               ← Backend deps + build scripts (DO NOT TOUCH)
├── tsconfig.json              ← TypeScript config (DO NOT TOUCH)
├── .env.example               ← Env template (DO NOT TOUCH)
├── Readme.md                  ← Project docs
├── FRONTEND_LANDING_PAGE_GUIDE.md ← Your primary frontend spec
└── [docs: BOBSync-spec.md, FLOW_DIAGRAM.md, GIST_EXPLANATION.md, QUICK_START.md]
```

**Your work zone:** Create a new `frontend/` directory (or equivalent, e.g., `landing/` or `web/`) at the root level. Do not nest frontend files inside `src/`.

---

## WHAT TO BUILD

### Primary Deliverable: BobSync Landing Page

Build a **stunning, demo-optimized landing page** at `frontend/index.html` (or a React/Vite app in `frontend/`) that serves as:
- The **public face** of BobSync for hackathon judges
- A **demo companion** during live judging and video walkthroughs
- A **developer onboarding page** for real users

### Secondary Deliverable: Interactive Demo Dashboard (optional stretch goal)

If feasible, add a `frontend/demo.html` or `/demo` route that simulates the BobSync push/pull flow with animated terminal output — for use during live demo presentations.

---

## VISUAL DESIGN DIRECTION

This is the most important section. The design must be **cinematic, futuristic, and unmistakably premium**. Hackathon judges see dozens of projects — this UI must stop them cold.

### Core Aesthetic
- **Dark mode only** — deep space background (`#050510` to `#0A0A1A`)
- **Futuristic AI developer tool** — think Vercel meets Linear meets a sci-fi terminal
- **Glassmorphism / Liquid Glass** — frosted glass panels with backdrop blur, exactly like iOS 26's liquid glass. Every card, modal, and section should feel like it's floating on a luminous surface
- **Neon gradient accents** — primary palette: electric purple `#7C3AED` → cobalt blue `#2563EB` → cyan `#06B6D4`. Use these as glowing borders, text gradients, button fills, and animated highlights
- **Depth and layering** — multiple z-layers with blur, opacity, and subtle shadows to create a 3D floating effect

### Typography
- Headlines: **Inter** or **Cal Sans** — bold, tight tracking, white on dark
- Code: **JetBrains Mono** or **Fira Code** — green `#00FF9D` on near-black `#0D1117`
- Body: Inter, 16px, `rgba(255,255,255,0.75)`
- Gradient text for key hero phrases: `background-clip: text` with the purple→blue→cyan gradient

### 🚨 THE GOLDEN RULE: NO BORING VISUALS

**This is a hackathon. Static text on a dark background is an automatic loss.** Every section must be visually alive. If a section contains only text and no animation, illustration, or interactive element — it is not done. Go back and add one. The bar is: a judge should be able to scroll the page slowly while screen-recording and have something moving, glowing, or animating in every single viewport frame.

**Reject these common mistakes:**
- ❌ A wall of bullet points in a glass card with no visual element
- ❌ Section titles followed immediately by paragraphs of text
- ❌ Feature cards that only have an emoji + text with no glow, no animation, no depth
- ❌ The sync flow rendered as plain text arrows (`→`)
- ❌ Any section that looks like a README converted to HTML
- ❌ Flat, uniform spacing with no visual rhythm or hierarchy

**Every section must have at least one of:**
- An animated SVG diagram or illustration
- A live-animating terminal / code window
- Floating/orbiting particle elements
- A count-up number or animated stat
- Scroll-triggered stagger animation on child elements
- An interactive hover state that noticeably transforms the element

---

### Animation & Motion — Full Implementation Spec

Implement **every single animation listed below**. These are not optional enhancements — they are required features.

#### A. Page Background — Animated Star/Particle Field
Use a `<canvas>` element fixed behind all content. Draw 120 small dots (radius 1–1.5px, white at 15–35% opacity) randomly placed, each drifting at a unique slow velocity. On each frame, connect dots within 120px distance with a faint line (`rgba(124,58,237,0.08)`). This creates a living "neural network" background that reacts subtly and never stops moving.

```javascript
// Particle field — required, implement this exactly
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
const particles = Array.from({length: 120}, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  vx: (Math.random() - 0.5) * 0.4,
  vy: (Math.random() - 0.5) * 0.4,
  r: Math.random() * 1.5 + 0.5,
  opacity: Math.random() * 0.2 + 0.1
}));
function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(180,160,255,${p.opacity})`;
    ctx.fill();
  });
  particles.forEach((a, i) => particles.slice(i+1).forEach(b => {
    const d = Math.hypot(a.x-b.x, a.y-b.y);
    if (d < 120) {
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = `rgba(124,58,237,${0.08*(1-d/120)})`;
      ctx.lineWidth = 0.5; ctx.stroke();
    }
  }));
  requestAnimationFrame(animateParticles);
}
```

#### B. Hero Section — Staggered Entrance Animation
On page load, animate each hero child in sequence with a delay cascade:
```css
/* Base state — everything starts invisible and shifted down */
.hero-badge   { opacity: 0; transform: translateY(20px); animation: fadeUp 0.6s ease forwards 0.1s; }
.hero-title   { opacity: 0; transform: translateY(30px); animation: fadeUp 0.7s ease forwards 0.25s; }
.hero-sub     { opacity: 0; transform: translateY(20px); animation: fadeUp 0.6s ease forwards 0.45s; }
.hero-buttons { opacity: 0; transform: translateY(20px); animation: fadeUp 0.6s ease forwards 0.65s; }
.hero-diagram { opacity: 0; transform: translateY(40px) scale(0.96); animation: fadeUp 0.8s cubic-bezier(0.34,1.56,0.64,1) forwards 0.85s; }
.hero-terminal{ opacity: 0; transform: translateY(30px); animation: fadeUp 0.7s ease forwards 1.1s; }

@keyframes fadeUp {
  to { opacity: 1; transform: translateY(0) scale(1); }
}
```

#### C. Hero Diagram — Animated Sync Flow (SVG)
Build the Device A → Gist → Device B diagram as an inline SVG. The diagram must have:
- Three nodes (laptop icon, shield/lock icon, desktop icon) with soft glow halos (`filter: drop-shadow(0 0 12px #7C3AED)`)
- Two connecting paths (SVG `<path>`) with animated dashes traveling along them using `stroke-dasharray` + `stroke-dashoffset` animation
- Tiny glowing "data packet" circles (3–4 per path) animating along the `<path>` using `animateMotion`
- The center Gist node should slowly pulse (scale 1→1.05→1, `animation: pulse 2s ease-in-out infinite`)
- Node labels below each icon in gradient text

```svg
<!-- Data packet traveling along path — required pattern -->
<circle r="3" fill="#7C3AED">
  <animateMotion dur="2s" repeatCount="indefinite" begin="0s">
    <mpath href="#path-left"/>
  </animateMotion>
</circle>
<circle r="3" fill="#06B6D4">
  <animateMotion dur="2s" repeatCount="indefinite" begin="0.7s">
    <mpath href="#path-left"/>
  </animateMotion>
</circle>
```

#### D. Terminal Typewriter — Hero
A floating terminal window below the CTAs with a dark glass style and green cursor blink. Auto-type through two sequences:

**Sequence 1 (push):**
```
$ npx bobsync push
✓ BobSync push complete
  Project:     github.com/yourname/project
  Checkpoints: 12 files · 47 KB → 18 KB encrypted
  Gist:        https://gist.github.com/abc123
  Timestamp:   2026-05-17T10:30:45Z
```

**Sequence 2 (pull, after 1.5s pause):**
```
$ npx bobsync pull
✓ BobSync pull complete
  Project:     github.com/yourname/project
  Restored:    12 checkpoints
  Run /restore <checkpoint-name> in Bob to resume.
```

Type each character at ~28ms intervals. After completing both sequences, clear and restart. The cursor (`|`) should blink at 500ms intervals at all times. Line-by-line output lines after the command should appear with a 120ms delay between lines (not character-by-character — that's too slow for output).

#### E. Scroll-Triggered Animations — IntersectionObserver
Every `.card`, `.step`, `.section-header`, `.stat`, `.use-case`, `.faq-item` starts invisible. When it enters the viewport (threshold: 0.15), add `.visible` class. Cards in a row must stagger — apply `transition-delay: calc(var(--i) * 80ms)` where `--i` is the card index set via inline style.

```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.15 });
document.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
  el.style.setProperty('--i', i % 4); // reset counter per row
  observer.observe(el);
});
```

```css
.animate-on-scroll {
  opacity: 0;
  transform: translateY(32px);
  transition: opacity 0.6s ease, transform 0.6s cubic-bezier(0.34, 1.2, 0.64, 1);
  transition-delay: calc(var(--i, 0) * 80ms);
}
.animate-on-scroll.visible {
  opacity: 1;
  transform: translateY(0);
}
```

#### F. Animated Count-Up Stats
The problem section must include 3 large glowing stat numbers. When they scroll into view, animate from 0 to their value:
- **"~2hrs"** — average context rebuild time per device switch
- **"2"** — commands to sync everything
- **"256-bit"** — encryption strength (animate as a typewriter, not a counter)

```javascript
function countUp(el, target, duration = 1200) {
  const start = performance.now();
  const update = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target) + (el.dataset.suffix || '');
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}
```

#### G. Card Hover — 3D Tilt + Glow Intensify
Every glass card must respond to mouse movement with a subtle 3D tilt and glow intensification:

```javascript
document.querySelectorAll('.glass-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(600px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(-6px)`;
    card.style.boxShadow = `0 20px 60px rgba(0,0,0,0.5), 0 0 30px rgba(124,58,237,${0.15 + Math.abs(x+y)*0.2})`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.boxShadow = '';
  });
});
```

#### H. "How It Works" — Animated Pipeline
The 4-step technical pipeline must animate as a connected vertical timeline. When it scrolls into view:
1. A vertical glowing line draws downward (CSS `height` from 0% → 100%, transition 1.2s ease)
2. Each step node (numbered circle) pops in sequentially with a scale bounce (`scale(0) → scale(1.15) → scale(1)`)
3. The connector line between steps is a dashed animated line (same `stroke-dashoffset` trick as the hero SVG)

#### I. Security Section — Orbiting Shield Animation
The security section center graphic is a shield SVG with 3 small lock icons orbiting it in a slow CSS `@keyframes` rotation at different radii and speeds:

```css
@keyframes orbit {
  from { transform: rotate(0deg) translateX(60px) rotate(0deg); }
  to   { transform: rotate(360deg) translateX(60px) rotate(-360deg); }
}
.orbit-1 { animation: orbit 6s linear infinite; }
.orbit-2 { animation: orbit 9s linear infinite reverse; }
.orbit-3 { animation: orbit 12s linear infinite; }
```

The shield itself breathes with a `filter: drop-shadow` pulse.

#### J. Navbar — Scroll-Aware Behavior
On scroll past 80px, add `.scrolled` class to `<nav>`: increase backdrop blur, add a stronger glass border, slightly reduce height (80px → 64px with transition). This gives satisfying feedback that the user is scrolling.

#### K. CTA Button — Ripple on Click
```javascript
document.querySelectorAll('.btn-primary').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    ripple.style.cssText = `position:absolute;border-radius:50%;background:rgba(255,255,255,0.3);
      width:0;height:0;left:${e.clientX-rect.left}px;top:${e.clientY-rect.top}px;
      transform:translate(-50%,-50%);animation:ripple 0.6s ease-out forwards;pointer-events:none;`;
    this.style.position = 'relative'; this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});
```
```css
@keyframes ripple {
  to { width: 300px; height: 300px; opacity: 0; }
}
```

#### L. FAQ Accordion — Smooth Height Transition
Never use `display: none` toggle — it can't animate. Use `max-height`:
```javascript
function toggleFaq(item) {
  const body = item.querySelector('.faq-body');
  const isOpen = item.classList.contains('open');
  // Close all
  document.querySelectorAll('.faq-item.open').forEach(i => {
    i.classList.remove('open');
    i.querySelector('.faq-body').style.maxHeight = '0';
    i.querySelector('.faq-chevron').style.transform = 'rotate(0deg)';
  });
  if (!isOpen) {
    item.classList.add('open');
    body.style.maxHeight = body.scrollHeight + 'px';
    item.querySelector('.faq-chevron').style.transform = 'rotate(180deg)';
  }
}
```

### Component Design Language

**Glass Cards:**
```css
background: rgba(255, 255, 255, 0.04);
backdrop-filter: blur(24px) saturate(180%);
-webkit-backdrop-filter: blur(24px) saturate(180%);
border: 1px solid rgba(255, 255, 255, 0.08);
border-radius: 20px;
box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.1);
```

**Glowing Borders (on hover/active):**
```css
border: 1px solid rgba(124, 58, 237, 0.6);
box-shadow: 0 0 20px rgba(124, 58, 237, 0.3), 0 0 60px rgba(37, 99, 235, 0.1);
```

**Primary CTA Button:**
```css
background: linear-gradient(135deg, #7C3AED, #2563EB);
border-radius: 12px;
padding: 14px 32px;
font-weight: 700;
letter-spacing: 0.02em;
box-shadow: 0 0 30px rgba(124, 58, 237, 0.5);
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
```

**Terminal / Code Block:**
```css
background: rgba(0, 0, 0, 0.6);
backdrop-filter: blur(12px);
border: 1px solid rgba(0, 255, 157, 0.2);
border-radius: 12px;
font-family: 'JetBrains Mono', monospace;
color: #00FF9D;
box-shadow: 0 0 40px rgba(0, 255, 157, 0.05);
```

---

## PAGE SECTIONS — DETAILED SPEC

Build each section in order. All content is sourced from the `FRONTEND_LANDING_PAGE_GUIDE.md` in the repo.

### 1. Navigation Bar
- Fixed/sticky, glassmorphic (`backdrop-filter: blur(20px)`)
- Logo: `⚡ BobSync` in gradient text
- Nav links: Features · How It Works · Install · Demo
- CTA button: "View on GitHub" (secondary style)
- Mobile hamburger menu
- Thin gradient border at bottom

### 2. Hero Section
- **Headline (gradient text):** "Never Lose Your AI Assistant's Memory Again"
- **Subheadline:** "BobSync encrypts and syncs IBM Bob Shell checkpoints to GitHub Gists — so your AI remembers everything, everywhere."
- **Two CTA buttons:** "Get Started in 2 Minutes" (primary glow) · "View on GitHub" (ghost/outlined)
- **Hero Visual:** Animated SVG or CSS diagram showing:
  - Left node: Laptop icon with label "Device A"
  - Center node: GitHub Gist shield icon with "Encrypted · Private"
  - Right node: Desktop icon with label "Device B"
  - Animated flowing particles/arrows traveling left→center→right in a loop
  - Nodes should have a soft glow halo
- **Background:** Subtle animated grid or particle field; faint radial gradient purple glow behind hero text
- **Terminal typewriter animation** below the CTA — a floating terminal window cycling through the push/pull demo output

### 3. Problem Statement Section
- Section label: "THE PROBLEM" in small caps with a neon accent underline
- Headline: "Bob's Memory Is Trapped on One Device"
- Two-column glass card layout:
  - Left card: "Monday morning scenario" — terminal showing the painful context-loss moment (styled code block, slightly red-tinted glow)
  - Right card: The three failure points with animated ❌ icons
- Stat callouts: "Hours of context lost per device switch" — displayed as large glowing numbers
- Animate cards in on scroll

### 4. Solution Section
- Section label: "THE SOLUTION"
- Headline: "Encrypted Cloud Sync. Two Commands."
- **Interactive 3-step flow diagram** (horizontal on desktop, vertical on mobile):
  - Step 1: `npx bobsync push` → animated upward arrow
  - Step 2: Encrypted GitHub Gist (animated lock icon with particle orbit)
  - Step 3: `npx bobsync pull` → animated downward arrow
  - Steps connected by animated glowing path
- Below the diagram: **4 feature cards** in a 2×2 grid (or 4-column row):
  - 🔒 **Secure** — AES-256-GCM, passphrase never leaves device
  - 💰 **Free Forever** — GitHub's unlimited private gists
  - ⚡ **Lightning Fast** — push/pull in under 2 seconds
  - 🎯 **Zero Config** — one-time 30-second setup
  - Each card: glass style, icon with neon glow, hover lift effect

### 5. How It Works — Technical Deep Dive
- Headline: "Under the Hood"
- 4-step numbered list with large neon step numbers:
  1. Read checkpoint files from `~/.bob/tmp/<hash>/checkpoints/`
  2. Compress with tar.gz (~70% size reduction)
  3. Encrypt with AES-256-GCM (scrypt key derivation)
  4. Upload to private GitHub Gist tagged by git remote URL
- Each step has a glass card with a subtle code snippet illustration
- Emphasize "zero external servers — all cryptography runs locally"

### 6. Installation Guide
- Section headline: "Get Started in 3 Steps"
- **Prerequisites box** — glass card with green checkmark icons
- **Step 1:** Install — large dark terminal block with green text, copy button
  ```
  npx bobsync@latest install
  ```
- **Step 2:** Verify — terminal block showing `npx bobsync@latest doctor` with the full ✓ output
- **Step 3:** Daily Usage — side-by-side terminal panels: Device A (push) on the left, Device B (pull) on the right with animated sync arrows between them
- Every command block: copy-to-clipboard button (clipboard icon → checkmark animation on click)
- Step numbers with glowing neon circles

### 7. Use Cases Section
- Headline: "Built for How Developers Actually Work"
- 3 glass cards (horizontal scroll on mobile):
  - 🏠→🏢 **Remote Workers** — home office to corporate machine
  - 💻→🖥️ **Multi-Device Devs** — laptop to desktop
  - 👥 **Team Context Sharing** — share Bob sessions with colleagues
- Each card: scenario description + before/after mini-terminal snippets

### 8. Security Section
- Headline: "Security First. Always."
- Dark glass panel with 3 security pillars:
  - End-to-end encryption — passphrase never transmitted
  - Private GitHub Gists — zero public exposure
  - No external servers — all crypto runs on your machine
- Animated security shield icon with orbiting lock particles
- Code snippet showing the AES-256-GCM encryption signature (from `src/lib/crypto.ts` — display only, not linked)

### 9. FAQ Section
- Accordion-style, glass panels
- Questions (source from `FRONTEND_LANDING_PAGE_GUIDE.md`):
  - Do I need to pay for GitHub?
  - Is my code/context sent to any external server?
  - What happens if I forget my passphrase?
  - Does this work on Windows/Linux/macOS?
  - Can I share my context with teammates?
- Expand/collapse with smooth CSS height transition and rotating chevron icon

### 10. Footer
- Dark glass strip
- Left: `⚡ BobSync` logo + tagline "Cross-device AI memory for IBM Bob Shell"
- Center: Navigation links
- Right: GitHub link (GitHub icon) · MIT License badge
- Bottom micro-text: "Built for the IBM Bob Hackathon on lablab.ai · Team Sasti Masti"
- Thin neon gradient top border

---

## TECHNICAL IMPLEMENTATION REQUIREMENTS

### Technology Stack
1. **First:** Inspect the repository for any existing frontend setup (check for `vite.config.*`, `next.config.*`, `webpack.config.*`, any `frontend/` or `web/` directories, or HTML files in the root)
2. **If no frontend exists:** Create a self-contained `frontend/` directory using either:
   - **Pure HTML/CSS/JS** (single `index.html` — maximum compatibility, zero build step), OR
   - **Vite + React + TypeScript** with Tailwind CSS (if the team prefers a component-based approach)
3. **Prefer the option that works with zero additional config** for a hackathon demo — a polished single `index.html` is perfectly acceptable and often more reliable

### Frontend File Structure (if creating from scratch)
```
frontend/
├── index.html          ← Main landing page
├── demo.html           ← (Optional) Interactive demo screen
├── css/
│   └── styles.css      ← All styles (or inline in <style> for single-file)
├── js/
│   └── main.js         ← All interactions (animations, copy, accordion, typewriter)
└── assets/
    └── (SVG icons, if any)
```

### Required Interactions (JavaScript)

All of the following must be implemented. See the **Animation & Motion — Full Implementation Spec** section above for the exact code patterns.

- **Particle background canvas**: 120-particle neural network field, continuous `requestAnimationFrame` loop
- **Hero stagger entrance**: Every hero child animates in on load with a delay cascade
- **Hero SVG sync diagram**: Animated `animateMotion` data packets + pulsing center node
- **Terminal typewriter**: Character-by-character push sequence → pause → pull sequence → loop, with blinking cursor
- **Scroll reveal (IntersectionObserver)**: All `.animate-on-scroll` elements fade+slide in with staggered delay
- **Count-up stats**: Numbers animate from 0 on scroll-into-view
- **3D card tilt**: `mousemove` → `perspective rotateX/Y` on all `.glass-card` elements
- **How It Works pipeline**: Vertical line draw + sequential node pop-in on scroll
- **Security shield orbit**: CSS `@keyframes orbit` with 3 lock icons at different speeds
- **Navbar scroll-aware**: `.scrolled` class toggle past 80px scroll
- **CTA button ripple**: DOM-injected ripple span on click
- **FAQ smooth accordion**: `max-height` transition, chevron rotation, only one open at a time
- **Copy to clipboard**: Clipboard icon → animated checkmark for 1.5s on all code blocks
- **Smooth scroll**: `behavior: 'smooth'` on all nav anchor links
- **Mobile nav**: Hamburger → X icon transition, menu slides down with `max-height` animation

### Fonts (load via Google Fonts or system stack)
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
```

### Responsive Design
- Mobile-first. Test at 375px, 768px, 1024px, 1440px
- Stack all grid layouts to single column below 768px
- Terminal side-by-side layout stacks vertically on mobile
- Navigation collapses to hamburger below 768px

### Performance
- No large third-party JS libraries required — vanilla JS is preferred for animations
- If using a framework: Vite with code splitting
- SVG icons inline or from Heroicons CDN
- CSS animations prefer `transform` and `opacity` (GPU-composited, no layout thrash)
- `will-change: transform` on animated hero elements only

### Accessibility
- Semantic HTML5: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
- `aria-label` on icon-only buttons (copy button, mobile nav toggle)
- `prefers-reduced-motion` media query: disable all non-essential animations
- Color contrast ≥ 4.5:1 for all body text
- Focus indicators on all interactive elements (keyboard nav)

---

## DEMO VIDEO OPTIMIZATION

This page will be screen-recorded for the hackathon submission video. Optimize for it:
- **Hero section must be visually stunning within 0.5 seconds of page load** — no delayed hero paint
- **Animations must be smooth at 60fps** — test before recording
- **The terminal typewriter animation is the hero's centerpiece** — make it dramatic and perfectly timed
- **The sync flow diagram must animate automatically** — no user interaction required to trigger it
- **Dark background works best for screen recording** — do not use any white/light backgrounds anywhere
- **The page should tell the full product story as the user scrolls** — judges watching a scroll demo should understand the entire product value prop without narration

---

## CONTENT SOURCE OF TRUTH

All copy, commands, output examples, feature descriptions, and FAQ content must be sourced from:
- `FRONTEND_LANDING_PAGE_GUIDE.md` — primary content spec
- `Readme.md` — commands, output examples, technical details
- `BOBSync-spec.md` — technical architecture details (for the "Under the Hood" section)

Do not invent features, commands, or capabilities not present in these documents.

---

## TEAM CREDIT

Include a subtle team credit in the footer or on a small badge in the hero:
- **Team:** Sasti Masti
- **Members:** Laiba Kamal · Mishaal Iman · Naba Yousuf · Bilal Raza · Mustafa Zuberi
- **Event:** IBM Bob Hackathon · lablab.ai

---

## EXECUTION ORDER

Follow this sequence exactly:

1. **Inspect** — Read the full repository tree. Identify any existing frontend files. Read `FRONTEND_LANDING_PAGE_GUIDE.md`, `Readme.md`, and `BOBSync-spec.md` in full
2. **Plan** — Decide on the frontend stack (HTML/CSS/JS vs Vite+React). State your decision and why
3. **Scaffold** — Create the directory structure and base files
4. **Build section by section** — Hero → Problem → Solution → How It Works → Install → Use Cases → Security → FAQ → Footer
5. **Add interactions** — Copy buttons, accordion, scroll animations, typewriter, mobile nav
6. **Polish** — Glassmorphism, glow effects, hover states, transitions
7. **Review** — Confirm no backend files were touched. Run `npm run build` to verify backend still compiles cleanly

---

## SUCCESS CRITERIA

The frontend build is complete and successful when:

- ✅ `frontend/index.html` opens in a browser with zero errors in the console
- ✅ The page is visually stunning on first load — dark, glassy, animated, premium
- ✅ All 10 sections are present and fully styled
- ✅ Particle canvas background is moving at all times — never static
- ✅ Hero elements stagger-animate in on load (badge → title → sub → buttons → diagram → terminal)
- ✅ Hero SVG diagram has animated data packets traveling along paths via `animateMotion`
- ✅ Terminal typewriter cycles push → pull sequences with blinking cursor, loops forever
- ✅ Every card and section animates in on scroll via IntersectionObserver with staggered delay
- ✅ Stats count up from zero when scrolled into view
- ✅ Every `.glass-card` tilts in 3D on mouse hover
- ✅ "How It Works" pipeline draws its connecting line on scroll-into-view
- ✅ Security section has orbiting lock icons around a pulsing shield
- ✅ Navbar transitions to scrolled style after 80px
- ✅ CTA buttons emit a click ripple
- ✅ All code blocks have working copy-to-clipboard buttons with checkmark animation
- ✅ FAQ accordion expands/collapses smoothly with chevron rotation
- ✅ Page is fully responsive on mobile (375px)
- ✅ `npm run build` still passes without errors (backend untouched)
- ✅ `npm test` still passes without errors (tests untouched)
- ✅ No files in `src/` or `tests/` were modified

---

*Built for the IBM Bob Hackathon on lablab.ai · Team Sasti Masti*

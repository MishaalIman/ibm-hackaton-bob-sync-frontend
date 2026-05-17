# BobSync Frontend

This is the landing page for BobSync - a cross-device IBM Bob Shell checkpoint synchronization tool.

## 🎨 Design Features

- **Particle Canvas Background**: 120-particle neural network animation
- **Glassmorphism UI**: Frosted glass panels with backdrop blur
- **Hybrid Color Palette**: Warm orange/red primary (#F2613F) with purple/cyan accents (#7C3AED, #2563EB, #06B6D4)
- **Advanced Animations**:
  - Hero stagger entrance on page load
  - Scroll-triggered animations with stagger delays
  - 3D card tilt on hover
  - Animated SVG sync flow diagram with data packets
  - Count-up statistics
  - Orbiting shield security animation
  - Terminal typewriter effect
  - Button ripple effects
  - Smooth FAQ accordion

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ (20+ recommended)
- npm or pnpm

### Installation

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install
# or
pnpm install

# Run development server
npm run dev
# or
pnpm dev

# Build for production
npm run build
# or
pnpm build

# Start production server
npm start
# or
pnpm start
```

### Development Server

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
frontend/
├── app/
│   ├── layout.tsx          # Root layout with ParticleCanvas
│   ├── page.tsx            # Main page with all sections
│   └── globals.css         # Global styles + animations
├── components/
│   ├── particle-canvas.tsx         # Animated background
│   ├── animated-sync-diagram.tsx   # SVG sync flow
│   ├── navbar.tsx                  # Navigation bar
│   ├── hero-section.tsx            # Hero with terminals
│   ├── problem-section.tsx         # Problem statement
│   ├── solution-section.tsx        # Solution overview
│   ├── install-section.tsx         # Installation guide
│   ├── commands-section.tsx        # Command reference
│   ├── use-cases-section.tsx       # Use cases
│   ├── technical-section.tsx       # Technical details
│   ├── security-section.tsx        # Security features
│   ├── troubleshooting-section.tsx # Troubleshooting
│   ├── faq-section.tsx             # FAQ accordion
│   ├── final-cta-section.tsx       # Final CTA
│   ├── footer.tsx                  # Footer
│   └── terminal.tsx                # Terminal components
├── hooks/
│   ├── use-card-tilt.ts            # 3D card tilt effect
│   ├── use-scroll-animation.ts     # Scroll reveal animations
│   └── use-count-up.ts             # Count-up number animation
└── public/                         # Static assets
```

## 🎯 Key Components

### ParticleCanvas
Animated neural network background with 120 particles and connecting lines.

### AnimatedSyncDiagram
SVG diagram showing Device A → Encrypted Gist → Device B with animated data packets.

### Terminal Components
- `TerminalWindow`: Terminal UI wrapper
- `TypewriterText`: Character-by-character typing animation
- `CopyButton`: Copy-to-clipboard with feedback
- `CodeBlock`: Syntax-highlighted code blocks
- `TerminalOutput`: Command + output display

### Custom Hooks
- `useCardTilt`: 3D perspective tilt on mouse move
- `useScrollAnimation`: IntersectionObserver-based reveal
- `useStaggeredScrollAnimation`: Staggered child animations
- `useCountUp`: Animated number counting

## 🎨 Color Palette

### Primary (Warm)
- Background: `#0C0C0C`
- Surface: `#481E14`
- Accent: `#F2613F`
- Accent Hover: `#9B3922`

### Accents (Cool)
- Purple: `#7C3AED`
- Blue: `#2563EB`
- Cyan: `#06B6D4`
- Neon Green: `#00FF9D`

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: 640px, 768px, 1024px, 1280px
- Hamburger menu below 768px
- Stacked layouts on mobile
- Touch-friendly interactions

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus indicators
- `prefers-reduced-motion` support
- Color contrast ≥ 4.5:1

## 🔧 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **UI Components**: Radix UI
- **Fonts**: IBM Plex Sans, IBM Plex Mono, Fira Code

## 📦 Build Output

The production build creates an optimized static site in `.next/`:
- Minified JavaScript bundles
- Optimized CSS
- Static HTML pages
- Compressed assets

## 🚀 Deployment

### Vercel (Recommended)
```bash
vercel
```

### Static Export
```bash
npm run build
# Deploy the .next/ directory
```

### Docker
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

## 📄 License

MIT License - Built for the IBM Bob Hackathon on lablab.ai

## 👥 Team

**Team Sasti Masti**
- Laiba Kamal
- Mishaal Iman
- Naba Yousuf
- Bilal Raza
- Mustafa Zuberi

---

**Note**: This frontend is completely independent of the backend MCP server. It's a static landing page that can be deployed separately.
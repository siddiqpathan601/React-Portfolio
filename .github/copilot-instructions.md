# Copilot Instructions: Portfolio Project

## Project Overview
This is a **production-grade React portfolio** for Siddiq Pathan (Full-Stack Developer). Built with Vite, React 19, Tailwind CSS, and Framer Motion with a focus on clean code and accessibility.

## Architecture & Data Flow

### Component Structure
- **Sections** ([src/sections/](../src/sections)) - Page sections (Hero, About, Skills, Projects, Contact, Footer)
- **Components** ([src/components/index.jsx](../src/components/index.jsx)) - Reusable UI primitives:
  - `Section` wrapper with animated headers
  - `Button`, `Card`, `ProjectCard`, `SkillCard` - standardized styled components
  - All components respect `useReducedMotion()` for accessibility
- **Data-Driven** ([src/data/portfolio.js](../src/data/portfolio.js)) - Single source of truth for content (hero, about, skills, projects, contact info)

### Theme System
- **Context Provider**: [ThemeContext.jsx](../src/context/ThemeContext.jsx) manages dark/light theme
- Syncs with localStorage and system preference on mount
- Applied via `dark` class on `<html>` element
- Use `useTheme()` hook in components to access `{ isDark, toggleTheme }`

## Styling Patterns & Colors

### Tailwind Configuration
- **Custom Colors** (tailwind.config.js):
  - `primary: #030712` - Main background
  - `secondary: #0f172a` - Card backgrounds
  - `accent: #8b5cf6` - Purple primary accent
  - `accent-cyan: #06b6d4` - Cyan secondary accent
- **Dark Mode**: Uses class-based strategy (`darkMode: 'class'`)
- **Gradients**: 
  - `hero-gradient` - Purple-to-cyan overlay
  - `gradient-text` class for purple-to-cyan text (see [COLOR_PALETTE_GUIDE.md](../COLOR_PALETTE_GUIDE.md))

### Component Styling Examples
```jsx
// Use Tailwind utilities with custom colors
<div className="bg-secondary border border-tertiary">
  <h2 className="text-white gradient-text">Heading</h2>
</div>

// Hover states
<button className="bg-accent hover:bg-accent-hover">Click</button>
```

## Animation & Motion Patterns

### Framer Motion Usage
- **All animated components must check** `useReducedMotion()` for accessibility
- Common pattern in sections:
```jsx
const reduceMotion = useReducedMotion();
const variants = {
  hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
  visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.7 } }
};
```
- **Container animations** use `staggerChildren: 0.12` with `delayChildren: 0.08`
- **Scroll animations** use `whileInView` with `viewport={{ once: true }}`
- See [HeroSection.jsx](../src/sections/HeroSection.jsx) for reference implementation

## Development Workflows

### Commands
- `npm run dev` - Start Vite dev server on http://localhost:5173
- `npm run build` - Production build to `dist/`
- `npm run lint` - Run ESLint with flat config
- `npm run preview` - Preview production build locally

### ESLint Rules
- Flat config format (eslint.config.js)
- Rules: no unused vars (except capitalized/underscore-prefixed), React hooks, React refresh
- Disable rules in files with `/* eslint-disable-next-line rule-name */` (see components importing unused `motion`)

## Code Patterns & Conventions

### Section Structure
Each section follows this pattern (see [src/sections/](../src/sections)):
1. Import `Section` wrapper, `portfolioData`, and icons/components
2. Destructure relevant data from `portfolioData`
3. Define Framer Motion variants with `useReducedMotion()` checks
4. Use `useTheme()` hook if dark/light differences needed
5. Render with `<Section id="..." title="..." subtitle="...">` wrapper

### Component Props Pattern
- Sections accept `onProjectsClick` callback for smooth scrolling
- Components take className for composition: `<Section className="custom-bg">`
- Icons from `lucide-react` or `react-icons`

### Accessibility
- Skip link in App.jsx: `<a href="#main" className="skip-link sr-only-focusable">`
- Semantic HTML: Use `<section>`, `<main>`, proper heading hierarchy
- Icons marked `aria-hidden="true"` when decorative
- Video element: `aria-hidden="true" tabIndex={-1}` to prevent focus

## Key Files to Reference

| File | Purpose |
|------|---------|
| [src/data/portfolio.js](../src/data/portfolio.js) | Single source of truth for all content |
| [src/components/index.jsx](../src/components/index.jsx) | All reusable UI components (232 lines) |
| [src/context/ThemeContext.jsx](../src/context/ThemeContext.jsx) | Theme state management |
| [tailwind.config.js](../tailwind.config.js) | Color palette and Tailwind extensions |
| [src/App.jsx](../src/App.jsx) | App entry, ThemeProvider wrapper, sections layout |
| [COLOR_PALETTE_GUIDE.md](../COLOR_PALETTE_GUIDE.md) | Detailed color system and typography rules |

## Common Tasks

### Adding Content
1. Update [src/data/portfolio.js](../src/data/portfolio.js) with new data
2. Sections automatically read from `portfolioData` - no hardcoded text

### Creating New Section
1. Create file in [src/sections/](../src/sections)
2. Import `Section`, `portfolioData`, components
3. Follow animation pattern with `useReducedMotion()`
4. Import and add to [src/App.jsx](../src/App.jsx) main content

### Styling Changes
1. Modify Tailwind classes (prefer utilities over custom CSS)
2. Update colors in [tailwind.config.js](../tailwind.config.js)
3. Use `gradient-text` class for accent gradients
4. Dark mode: add `dark:` prefix for dark-specific styles

### Video/Asset Updates
- Hero video: place in `public/back-clip.mp4`
- Images: store in `public/` and reference with `/` prefix

# Alberto Chesa Tierz — Portfolio

A modern, bilingual developer portfolio built with Astro 5, Tailwind CSS 4, and featuring dark/light theme support with an elegant editorial design.

Made with 🧡 by [Web Reactiva](https://webreactiva.com)

![Portfolio Screenshot](./screenshot.png)

## Quick Start.

```bash
npm install
npm run dev
```

The site will be available at `http://localhost:4321`

## Commands

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start dev server at `localhost:4321`        |
| `npm run build`   | Build production site to `./dist/`          |
| `npm run preview` | Preview production build locally            |

## Customization Guide

### 1. Default Language (`src/config.ts`)

**This is the first thing you should configure.**

#### Step 1: Edit `src/config.ts`

```typescript
export const siteConfig = {
  defaultLang: 'es',      // Language at root URL (/)
  secondaryLang: 'en',    // Language at /en/ URL
} as const;
```

#### Step 2: Rename the pages folder

```bash
# Switching from Spanish (default) to English (default)
mv src/pages/en src/pages/es
```

### 2. Profile Data (`src/content/profile.json`)

Update with your personal information: name, bio, experience, projects, skills, etc.

### 3. UI Translations (`src/i18n/translations.ts`)

Modify UI text strings for both languages.

### 4. Theme & Styling (`src/styles/global.css`)

Customize colors, fonts, and animations in the `@theme` block.

## Project Structure

```
src/
├── config.ts       # Language configuration (SINGLE SOURCE OF TRUTH)
├── components/     # UI components
├── content/        # Profile data (JSON)
├── i18n/           # Translations (imports from config.ts)
├── layouts/        # Page layouts
├── pages/          # Route pages
└── styles/         # Global CSS
```

## Features

- **Dark/Light Mode**: Automatic system detection with manual toggle
- **Bilingual**: Full Spanish/English support with toggle
- **Responsive**: Mobile-first design
- **Fast**: Astro's static generation with prefetching
- **Accessible**: Semantic HTML and keyboard navigation
- **Editorial Design**: Playfair Display + Source Sans 3 typography

## Tech Stack

- [Astro](https://astro.build) 5.x
- [Tailwind CSS](https://tailwindcss.com) 4.x
- TypeScript
- View Transitions API

## Deploy to Vercel

1. Push to GitHub
2. Import at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects Astro configuration

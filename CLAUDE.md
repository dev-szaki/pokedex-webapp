# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Pokédex web application built with Nuxt 4. The project uses:
- **Framework**: Nuxt 4 with Vue 3
- **UI Library**: Nuxt UI 3
- **Package Manager**: pnpm (preferred)
- **Linting**: ESLint with Nuxt configuration

## Common Commands

### Development
```bash
# Start development server (http://localhost:3000)
pnpm run dev

# Alternative using Justfile
just run
```

### Setup
```bash
# Install dependencies
pnpm install

# Alternative using Justfile
just setup
```

### Build and Production
```bash
# Build for production
pnpm run build

# Preview production build locally
pnpm run preview

# Generate static site
pnpm run generate
```

### Code Quality
```bash
# Run ESLint (configured via Nuxt)
npx eslint .
```

## Project Structure

```
app/
├── app.vue           # Main application component
├── assets/           # Static assets (CSS, images, etc.)
├── composables/      # Vue composables and utilities
├── constants/        # Application constants
├── layouts/          # Layout components
├── pages/            # File-based routing pages
└── stores/           # State management (likely Pinia)
```

## Architecture Notes

- **File-based Routing**: Pages are automatically routed based on file structure in `app/pages/`
- **Auto-imports**: Nuxt automatically imports composables, components, and utilities
- **Nuxt UI**: Uses Nuxt UI 3 for consistent design system and components
- **TypeScript**: Full TypeScript support with auto-generated types

## Development Guidelines

- Use `pnpm` as the package manager (lockfile present)
- Follow Nuxt 4 conventions for file organization
- Leverage Nuxt UI components for consistent styling
- Use composables in `app/composables/` for reusable logic
- Store application state in `app/stores/` directory
# Angular 21 + Module Federation + Tailwind CSS POC

Proof of concept exploring **Micro-Frontends (MFEs)** with **Angular 21**, **Webpack Module Federation** (`@angular-architects/module-federation`), **PrimeNG 21**, and **Tailwind CSS v4** as an alternative approach to decoupling large front-end applications into independently built and served modules.

## Motivation

Built to evaluate how **Module Federation** compares to an Nx modular-monolith micro-app strategy for:

- Independent development and serving of domain applications (`dashboard`, `form`)
- Runtime composition inside a shell application (`host`)
- Sharing common UI/utility code (`shared-lib`) and singleton Angular dependencies across remotes

## Workspace Structure

```text
projects/
├── host/          # Shell application (http://localhost:4200)
├── dashboard/     # Remote micro-frontend exposing ./Component (http://localhost:4201)
├── form/          # Remote micro-frontend exposing ./Component (http://localhost:4202)
└── shared-lib/    # Shared library across host and remotes
```

## Tech Stack

- **Framework:** Angular 21.2, RxJS 7.8, TypeScript 5.9
- **Micro-Frontends:** `@angular-architects/module-federation` 21.2, `ngx-build-plus`
- **UI & Styling:** PrimeNG 21, `@primeuix/themes`, Tailwind CSS v4 (`tailwindcss-primeui`), Bootstrap Icons
- **Testing & Quality:** Vitest 4, Prettier

## Getting Started

```bash
# Install dependencies
npm install

# Run host and all remotes concurrently
npm run run:all
```

Or run individual applications separately:

```bash
npx ng serve host        # http://localhost:4200
npx ng serve dashboard   # http://localhost:4201
npx ng serve form        # http://localhost:4202
```

Build and test:

```bash
npm run build
npm test
```

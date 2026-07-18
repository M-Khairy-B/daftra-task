# ⚡ Pokédex

A responsive Pokémon browser built with **React + TypeScript**, featuring two list
experiences (paginated + infinite scroll) and a dedicated detail route, powered by the
public [PokéAPI](https://pokeapi.co/).

## Tech stack

| Concern        | Choice                              | Why                                                              |
| -------------- | ----------------------------------- | --------------------------------------------------------------- |
| Framework      | React 19 + Vite                     | Fast dev/build; React Compiler removes manual memoization       |
| Language       | TypeScript (strict)                 | End-to-end type safety, API responses typed at the boundary     |
| Data fetching  | **@tanstack/react-query**           | Caching, dedup, `keepPreviousData` paging, `useInfiniteQuery`   |
| Routing        | **react-router-dom**                | Real routes — the detail page is a URL, not a modal             |
| Styling        | **Tailwind CSS v4**                 | Utility-first, mobile-first, no separate CSS files              |

## Getting started

```bash
npm install
cp .env.example .env   # optional — defaults work out of the box
npm run dev      # start the dev server
npm run build    # type-check + production build
npm run preview  # preview the production build
npm run lint     # eslint
```

## Features

- **Pagination view** (`/`) — numbered controls with previous/next and ellipsis. The page
  number lives in the URL (`?page=`), so it's shareable and back-button friendly.
  `keepPreviousData` keeps the current grid visible while the next page loads (no flash).
- **Infinite scroll view** (`/infinite`) — auto-loads the next batch via `IntersectionObserver`,
  **plus a "Load More" button** as an accessible fallback. Distinct offsets make duplicates
  impossible.
- **Detail page** (`/pokemon/:id`) — sprite, types, height, weight, base stats, abilities, and
  base experience on a dedicated route.
- **Loading** — reusable skeletons (`PokemonGridSkeleton`, `PokemonDetailSkeleton`); a small
  spinner is reserved for the Load More button.
- **Errors** — inline `ErrorState` with retry for failed fetches, plus an app-wide
  `ErrorBoundary` for unexpected runtime crashes.
- **Responsive & accessible** — 2→3→4 column grid, semantic navigation, `aria-current`,
  meaningful `alt` text, keyboard-operable controls, visible focus rings.

## Architecture

Feature-first structure with a shared foundation and a thin app shell:

```
src/
  app/                      # composition root
    App.tsx                 # <AppProviders><RouterProvider/></AppProviders>
    router.tsx              # route table
    providers/              # AppProviders, QueryProvider

  shared/                   # cross-feature building blocks
    components/             # ErrorBoundary, ErrorState, Spinner, Skeleton, Pagination
    hooks/                  # useIntersectionObserver
    lib/                    # http (typed fetch wrapper)
    utils/                  # constants (PAGE_SIZE), format helpers

    config/                 # env — typed, centralized environment variables

  features/pokemon/         # the Pokémon domain
    api/                    # endpoints + centralized query keys
    hooks/                  # usePokemonPage, useInfinitePokemon, usePokemonDetail
    components/             # cards, grid, tabs, type badge, stat bar, skeletons
    pages/                  # Paginated / Infinite / Detail / NotFound
    types/                  # API response types
```

**Separation of concerns:** API calls (`api/`) know nothing about React; hooks adapt them into
React Query; components render; pages compose. `PAGE_SIZE` is defined once and shared by both
views. Query keys are centralized in a `pokemonKeys` factory. List views derive each Pokémon's
id and sprite URL from the list response — **no N+1 detail requests** for the grid.

## Deployment

A static SPA. `vercel.json` and `public/_redirects` route all paths to `index.html` so deep
links like `/pokemon/25` work on refresh.

```bash
npm run build   # outputs to dist/
```

Deploy `dist/` to Vercel, Netlify, or any static host.

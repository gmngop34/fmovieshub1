# FreeMoviesHUB

## Current State
- Netflix-style dark-themed streaming site with Motoko backend and React frontend
- Navbar with logo and search bar; hamburger opens a Sidebar with Home, Trending, Top IMDb, New Releases navigation
- MoviesPage: grid of movie cards fetched from OMDB API (movies only)
- PlayerPage: embedded iframe player via 2embed.cc using IMDB ID, shows movie metadata
- Backend caches Movie objects by imdbId; supports user favorites via principal-based sets
- Routes: `/`, `/movies`, `/player/$imdbId`

## Requested Changes (Diff)

### Add
- **Anime section**: New route `/anime` with an AnimePage that fetches anime titles from OMDB (`type=series` + genre filter) and displays them in a grid similar to MoviesPage
- **TV Series section**: New route `/tv` with a TVPage that fetches TV series from OMDB (`type=series`) and displays them in a grid
- **Anime nav item** in Navbar (visible in top nav bar) and in Sidebar
- **TV Series nav item** in Sidebar
- **Season & Episode selector** in PlayerPage: when the content type is `series` (tv or anime), show a season number selector and an episode number selector below/beside the player; changing either re-embeds the iframe with `https://www.2embed.cc/embedtv/{imdbId}&s={season}&e={episode}`
- **Content type detection**: PlayerPage reads a `type` search param (`movie` | `series`) to decide whether to show the season/episode controls
- New hooks: `useSeriesContent` for fetching TV series, `useAnimeContent` for fetching anime series from OMDB
- New pages: `AnimePage.tsx`, `TVPage.tsx`

### Modify
- `App.tsx`: Add routes `/anime`, `/tv`, and update `/player/$imdbId` to accept optional `type`, `season`, `episode` search params
- `Navbar.tsx`: Add "Anime" nav link in the top bar (between logo and search)
- `Sidebar.tsx`: Add "Anime" and "TV Series" nav items
- `PlayerPage.tsx`: Read `type`, `season`, `episode` from search params; show season/episode selectors when type is `series`; use different embed URL for series; fetch metadata with OMDB `type=series` when applicable

### Remove
- Nothing removed

## Implementation Plan
1. Add `/anime` and `/tv` routes in `App.tsx` with proper search param validation; update `/player/$imdbId` to accept `type`, `season`, `episode` search params
2. Create `useAnimeContent` hook: searches OMDB with `type=series` + anime-themed keywords
3. Create `useTVContent` hook: searches OMDB with `type=series` + general TV keywords
4. Create `AnimePage.tsx`: grid of anime series with search support, links to player with `type=series`
5. Create `TVPage.tsx`: grid of TV series with search support, links to player with `type=series`
6. Update `PlayerPage.tsx`: read type/season/episode from search params; show compact season (1-10) and episode (1-24) selectors; embed URL switches between movie and series format; fetch correct OMDB data
7. Update `Navbar.tsx`: add "Anime" text nav link visible on desktop; mobile stays hamburger-only
8. Update `Sidebar.tsx`: add Anime and TV Series items with appropriate icons
9. Update `MovieCard.tsx` / `MovieGrid.tsx` if needed to support linking with type param

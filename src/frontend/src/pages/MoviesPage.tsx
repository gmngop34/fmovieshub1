import { useSearch } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { MovieGrid } from "../components/app/MovieGrid";
import { useMovies } from "../hooks/useMovies";

export function MoviesPage() {
  const search = useSearch({ from: "/movies" });
  const query = search.q || "";
  const cat = search.cat || "";

  const { movies, loading, searchMovies } = useMovies();
  const [searchResults, setSearchResults] = useState(movies);
  const [searchLoading, setSearchLoading] = useState(false);

  // Run search when query changes
  useEffect(() => {
    if (!query) {
      setSearchResults([]);
      return;
    }

    let cancelled = false;
    setSearchLoading(true);

    searchMovies(query).then((results) => {
      if (!cancelled) {
        setSearchResults(results);
        setSearchLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [query, searchMovies]);

  const filteredMovies = useMemo(() => {
    if (query) return searchResults;

    if (cat === "top") {
      return [...movies].sort((a, b) => {
        const rA = Number.parseFloat(a.imdbRating) || 0;
        const rB = Number.parseFloat(b.imdbRating) || 0;
        return rB - rA;
      });
    }
    if (cat === "trending") {
      // Use a stable pseudo-random sort based on imdbId
      return [...movies].sort((a, b) => a.imdbId.localeCompare(b.imdbId));
    }
    if (cat === "new") {
      return [...movies].sort(
        (a, b) => Number.parseInt(b.year) - Number.parseInt(a.year),
      );
    }
    return movies;
  }, [query, cat, movies, searchResults]);

  const isLoading = query ? searchLoading : loading;

  const pageTitle = query
    ? `Search: "${query}"`
    : cat === "top"
      ? "Top IMDb Movies"
      : cat === "trending"
        ? "Trending Now"
        : cat === "new"
          ? "New Releases"
          : "All Movies";

  return (
    <main
      data-ocid="movies.page"
      className="min-h-screen px-4 md:px-6 pt-8 pb-16"
    >
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          {query && <Search className="w-5 h-5 text-muted-foreground" />}
          <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            {pageTitle}
          </h1>
        </div>
        {!isLoading && (
          <p className="text-muted-foreground text-sm">
            {filteredMovies.length} movie
            {filteredMovies.length !== 1 ? "s" : ""} found
          </p>
        )}
      </div>

      {/* Grid */}
      <div data-ocid="movies.list">
        <MovieGrid movies={filteredMovies} loading={isLoading} />
      </div>
    </main>
  );
}

import { useNavigate, useSearch } from "@tanstack/react-router";
import { Search, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { MovieGrid } from "../components/app/MovieGrid";
import { useAnimeContent } from "../hooks/useAnimeContent";

export function AnimePage() {
  const search = useSearch({ from: "/anime" });
  const navigate = useNavigate();
  const query = search.q || "";

  const { animes, loading, searchAnime } = useAnimeContent();
  const [searchResults, setSearchResults] = useState(animes);
  const [searchLoading, setSearchLoading] = useState(false);
  const [localQuery, setLocalQuery] = useState(query);

  useEffect(() => {
    setLocalQuery(query);
  }, [query]);

  useEffect(() => {
    if (!query) {
      setSearchResults([]);
      return;
    }

    let cancelled = false;
    setSearchLoading(true);

    searchAnime(query).then((results) => {
      if (!cancelled) {
        setSearchResults(results);
        setSearchLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [query, searchAnime]);

  const displayedAnimes = query ? searchResults : animes;
  const isLoading = query ? searchLoading : loading;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (localQuery.trim()) {
      navigate({ to: "/anime", search: { q: localQuery.trim() } });
    } else {
      navigate({ to: "/anime", search: { q: "" } });
    }
  };

  return (
    <main
      data-ocid="anime.page"
      className="min-h-screen px-4 md:px-6 pt-8 pb-16"
    >
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                {query ? `Search: "${query}"` : "Anime"}
              </h1>
              {!isLoading && (
                <p className="text-muted-foreground text-sm">
                  {displayedAnimes.length} series found
                </p>
              )}
            </div>
          </div>

          {/* Search bar */}
          <form
            onSubmit={handleSearch}
            className="flex items-center gap-0 sm:ml-auto w-full sm:w-auto sm:max-w-xs"
          >
            <input
              data-ocid="anime.search_input"
              type="search"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder="Search anime..."
              className="flex-1 bg-secondary border border-border rounded-l-full px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/60 transition-colors min-w-0"
              aria-label="Search anime"
            />
            <button
              data-ocid="anime.submit_button"
              type="submit"
              className="px-4 py-2 bg-primary rounded-r-full hover:opacity-90 transition-opacity flex-shrink-0"
              aria-label="Search anime"
            >
              <Search className="w-4 h-4 text-primary-foreground" />
            </button>
          </form>
        </div>
      </div>

      {/* Grid */}
      <div data-ocid="anime.list">
        <MovieGrid
          movies={displayedAnimes}
          loading={isLoading}
          contentType="series"
        />
      </div>
    </main>
  );
}

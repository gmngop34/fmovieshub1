import { useNavigate, useSearch } from "@tanstack/react-router";
import { Monitor, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { MovieGrid } from "../components/app/MovieGrid";
import { useTVContent } from "../hooks/useTVContent";

export function TVPage() {
  const search = useSearch({ from: "/tv" });
  const navigate = useNavigate();
  const query = search.q || "";

  const { tvSeries, loading, searchTV } = useTVContent();
  const [searchResults, setSearchResults] = useState(tvSeries);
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

    searchTV(query).then((results) => {
      if (!cancelled) {
        setSearchResults(results);
        setSearchLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [query, searchTV]);

  const displayedSeries = query ? searchResults : tvSeries;
  const isLoading = query ? searchLoading : loading;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (localQuery.trim()) {
      navigate({ to: "/tv", search: { q: localQuery.trim() } });
    } else {
      navigate({ to: "/tv", search: { q: "" } });
    }
  };

  return (
    <main data-ocid="tv.page" className="min-h-screen px-4 md:px-6 pt-8 pb-16">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
              <Monitor className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                {query ? `Search: "${query}"` : "TV Series"}
              </h1>
              {!isLoading && (
                <p className="text-muted-foreground text-sm">
                  {displayedSeries.length} series found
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
              data-ocid="tv.search_input"
              type="search"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder="Search TV series..."
              className="flex-1 bg-secondary border border-border rounded-l-full px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/60 transition-colors min-w-0"
              aria-label="Search TV series"
            />
            <button
              data-ocid="tv.submit_button"
              type="submit"
              className="px-4 py-2 bg-primary rounded-r-full hover:opacity-90 transition-opacity flex-shrink-0"
              aria-label="Search TV series"
            >
              <Search className="w-4 h-4 text-primary-foreground" />
            </button>
          </form>
        </div>
      </div>

      {/* Grid */}
      <div data-ocid="tv.list">
        <MovieGrid
          movies={displayedSeries}
          loading={isLoading}
          contentType="series"
        />
      </div>
    </main>
  );
}

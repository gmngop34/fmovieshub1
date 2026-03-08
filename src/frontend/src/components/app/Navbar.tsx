import { useRouter } from "@tanstack/react-router";
import { Menu, Search } from "lucide-react";
import { useState } from "react";
import { useAppContext } from "../../context/AppContext";

export function Navbar() {
  const { openSidebar } = useAppContext();
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.navigate({ to: "/movies", search: { q: query.trim(), cat: "" } });
      setQuery("");
    }
  };

  const goHome = (e: React.MouseEvent) => {
    e.preventDefault();
    router.navigate({ to: "/" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-30 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="flex items-center gap-3 px-4 md:px-6 h-16">
        {/* Hamburger */}
        <button
          type="button"
          data-ocid="navbar.button"
          onClick={openSidebar}
          className="p-2 rounded-lg hover:bg-secondary transition-colors flex-shrink-0"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5 text-foreground" />
        </button>

        {/* Logo */}
        <a
          href="/"
          onClick={goHome}
          className="font-display text-xl md:text-2xl font-bold text-gradient-green flex-shrink-0"
        >
          FreeMoviesHUB
        </a>

        {/* Desktop nav links */}
        <nav className="hidden md:flex items-center gap-1 ml-4">
          <a
            href="/movies"
            data-ocid="navbar.movies.link"
            onClick={(e) => {
              e.preventDefault();
              router.navigate({ to: "/movies", search: { q: "", cat: "" } });
            }}
            className="px-3 py-1.5 rounded-lg text-sm font-semibold text-muted-foreground hover:text-primary hover:bg-primary/8 transition-all duration-200"
          >
            Movies
          </a>
          <a
            href="/tv"
            data-ocid="navbar.tv.link"
            onClick={(e) => {
              e.preventDefault();
              router.navigate({ to: "/tv", search: { q: "" } });
            }}
            className="px-3 py-1.5 rounded-lg text-sm font-semibold text-muted-foreground hover:text-primary hover:bg-primary/8 transition-all duration-200"
          >
            TV Series
          </a>
          <a
            href="/anime"
            data-ocid="navbar.anime.link"
            onClick={(e) => {
              e.preventDefault();
              router.navigate({ to: "/anime", search: { q: "" } });
            }}
            className="px-3 py-1.5 rounded-lg text-sm font-semibold text-muted-foreground hover:text-primary hover:bg-primary/8 transition-all duration-200"
          >
            Anime
          </a>
        </nav>

        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="flex items-center gap-0 flex-1 max-w-md ml-auto"
        >
          <input
            data-ocid="navbar.search_input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search movies..."
            className="flex-1 bg-secondary border border-border rounded-l-full px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/60 transition-colors min-w-0"
            aria-label="Search movies"
          />
          <button
            data-ocid="navbar.submit_button"
            type="submit"
            className="px-4 py-2 bg-primary rounded-r-full hover:opacity-90 transition-opacity flex-shrink-0"
            aria-label="Search"
          >
            <Search className="w-4 h-4 text-primary-foreground" />
          </button>
        </form>
      </div>
    </header>
  );
}

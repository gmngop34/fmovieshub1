import { useRouter } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { CategoryFilter } from "../components/app/CategoryFilter";
import { HeroBanner } from "../components/app/HeroBanner";
import { MovieGrid } from "../components/app/MovieGrid";
import { useMovies } from "../hooks/useMovies";
import type { Movie } from "../hooks/useMovies";

export function HomePage() {
  const router = useRouter();
  const { movies, loading } = useMovies();
  const [activeCategory, setActiveCategory] = useState("featured");

  const featuredMovie: Movie | null = movies[0] ?? null;

  const filteredMovies = useMemo(() => {
    if (activeCategory === "top" || activeCategory === "favorite") {
      return [...movies].sort((a, b) => {
        const rA = Number.parseFloat(a.imdbRating) || 0;
        const rB = Number.parseFloat(b.imdbRating) || 0;
        return rB - rA;
      });
    }
    return movies;
  }, [movies, activeCategory]);

  const displayedMovies = filteredMovies.slice(0, 8);

  return (
    <main data-ocid="home.page" className="min-h-screen">
      {/* Hero */}
      <section className="px-4 md:px-6 pt-6 pb-8">
        <HeroBanner movie={featuredMovie} loading={loading} />
      </section>

      {/* Category + Grid */}
      <section className="px-4 md:px-6 pb-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <CategoryFilter
            active={activeCategory}
            onChange={setActiveCategory}
          />
        </div>

        <MovieGrid movies={displayedMovies} loading={loading} />

        {/* View More */}
        {!loading && movies.length > 8 && (
          <div className="flex justify-center mt-8">
            <button
              type="button"
              data-ocid="home.primary_button"
              onClick={() =>
                router.navigate({ to: "/movies", search: { q: "", cat: "" } })
              }
              className="flex items-center gap-2 px-8 py-3 rounded-full border border-primary text-primary font-bold text-sm hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              View All Movies
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

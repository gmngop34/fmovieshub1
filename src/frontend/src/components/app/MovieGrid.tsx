import { Film } from "lucide-react";
import type { Movie } from "../../hooks/useMovies";
import { MovieCard } from "./MovieCard";
import { SkeletonCard } from "./SkeletonCard";

interface MovieGridProps {
  movies: Movie[];
  loading: boolean;
  contentType?: "movie" | "series";
}

export function MovieGrid({
  movies,
  loading,
  contentType = "movie",
}: MovieGridProps) {
  if (loading) {
    return (
      <div
        data-ocid="movie.loading_state"
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4"
      >
        {Array.from({ length: 8 }, (_, i) => `skeleton-${i}`).map((id) => (
          <SkeletonCard key={id} />
        ))}
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div
        data-ocid="movie.empty_state"
        className="flex flex-col items-center justify-center py-24 text-center"
      >
        <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-4">
          <Film className="w-8 h-8 text-muted-foreground" />
        </div>
        <p className="text-foreground font-semibold text-lg">No movies found</p>
        <p className="text-muted-foreground text-sm mt-1">
          Try a different search term
        </p>
      </div>
    );
  }

  return (
    <div
      data-ocid="movie.list"
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4"
    >
      {movies.map((movie, idx) => (
        <MovieCard
          key={movie.imdbId}
          movie={movie}
          index={idx}
          contentType={contentType}
        />
      ))}
    </div>
  );
}

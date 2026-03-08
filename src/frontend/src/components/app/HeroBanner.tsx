import { useRouter } from "@tanstack/react-router";
import { Heart, Play, Star } from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import type { Movie } from "../../hooks/useMovies";

interface HeroBannerProps {
  movie: Movie | null;
  loading: boolean;
}

export function HeroBanner({ movie, loading }: HeroBannerProps) {
  const router = useRouter();
  const { addFavorite, removeFavorite, isFavorite } = useAppContext();

  if (loading || !movie) {
    return (
      <div className="relative w-full h-[56vw] max-h-[640px] min-h-[320px] rounded-2xl overflow-hidden skeleton-pulse">
        <div className="w-full h-full bg-secondary" />
      </div>
    );
  }

  const fav = isFavorite(movie.imdbId);

  const handleWatch = () =>
    router.navigate({
      to: "/player/$imdbId",
      params: { imdbId: movie.imdbId },
      search: { type: "movie", season: 1, episode: 1 },
    });
  const handleFav = () => {
    if (fav) removeFavorite(movie.imdbId);
    else addFavorite(movie.imdbId);
  };

  return (
    <div
      data-ocid="hero.panel"
      className="relative w-full h-[56vw] max-h-[640px] min-h-[320px] rounded-2xl overflow-hidden"
    >
      {/* Background poster */}
      {movie.poster ? (
        <img
          src={movie.poster}
          alt={movie.title}
          className="absolute inset-0 w-full h-full object-cover scale-110"
          style={{ filter: "blur(4px) brightness(0.7)" }}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-secondary to-background" />
      )}

      {/* Gradient overlay */}
      <div className="hero-overlay absolute inset-0" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10 lg:p-14">
        {/* Genre chips */}
        <div className="flex gap-2 mb-3 flex-wrap">
          {movie.genre
            .split(",")
            .slice(0, 3)
            .map((g) => (
              <span
                key={g}
                className="text-xs font-semibold px-3 py-1 rounded-full border border-primary/50 text-primary"
              >
                {g.trim()}
              </span>
            ))}
        </div>

        {/* Title */}
        <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-3 leading-tight max-w-2xl">
          {movie.title}
        </h1>

        {/* Meta */}
        <div className="flex items-center gap-4 mb-4 text-sm text-gray-300">
          <span className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="font-semibold text-white">{movie.imdbRating}</span>
          </span>
          <span className="text-gray-400">•</span>
          <span>{movie.year}</span>
        </div>

        {/* Plot */}
        <p className="text-gray-300 text-sm md:text-base max-w-xl line-clamp-2 mb-6 leading-relaxed">
          {movie.plot}
        </p>

        {/* Actions */}
        <div className="flex gap-3 flex-wrap">
          <button
            type="button"
            data-ocid="hero.primary_button"
            onClick={handleWatch}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-all duration-300 shadow-green-glow-sm"
          >
            <Play className="w-4 h-4 fill-current" />
            Watch Now
          </button>
          <button
            type="button"
            data-ocid="hero.secondary_button"
            onClick={handleFav}
            className={`flex items-center gap-2 px-6 py-3 rounded-full border font-bold text-sm transition-all duration-300 ${
              fav
                ? "border-primary bg-primary/10 text-primary"
                : "border-white/30 bg-white/5 text-white hover:border-white/60"
            }`}
          >
            <Heart
              className={`w-4 h-4 ${fav ? "fill-primary text-primary" : ""}`}
            />
            {fav ? "Favorited" : "Add to Favorites"}
          </button>
        </div>
      </div>
    </div>
  );
}

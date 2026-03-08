import { useRouter } from "@tanstack/react-router";
import { Play } from "lucide-react";
import type { Movie } from "../../hooks/useMovies";

const QUALITY_COLORS: Record<string, string> = {
  BluRay: "bg-blue-600 text-white",
  WebRip: "bg-green-600 text-white",
  HDTC: "bg-orange-500 text-white",
  HD: "bg-violet-600 text-white",
  CAM: "bg-red-600 text-white",
};

interface MovieCardProps {
  movie: Movie;
  index: number;
  contentType?: "movie" | "series";
}

export function MovieCard({
  movie,
  index,
  contentType = "movie",
}: MovieCardProps) {
  const router = useRouter();
  const qualityClass =
    QUALITY_COLORS[movie.qualityLabel] ?? "bg-gray-700 text-white";

  const handleClick = () => {
    if (contentType === "series") {
      router.navigate({
        to: "/player/$imdbId",
        params: { imdbId: movie.imdbId },
        search: { type: "series", season: 1, episode: 1 },
      });
    } else {
      router.navigate({
        to: "/player/$imdbId",
        params: { imdbId: movie.imdbId },
        search: { type: "movie", season: 1, episode: 1 },
      });
    }
  };

  return (
    <button
      type="button"
      data-ocid={`movie.card.${index + 1}`}
      className="relative rounded-xl overflow-hidden cursor-pointer group card-hover-glow w-full text-left"
      style={{ aspectRatio: "2/3" }}
      onClick={handleClick}
      aria-label={`Watch ${movie.title}`}
    >
      {/* Poster */}
      {movie.poster ? (
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-full bg-secondary flex items-center justify-center">
          <span className="text-muted-foreground text-xs text-center px-2">
            {movie.title}
          </span>
        </div>
      )}

      {/* Quality Badge */}
      <span
        className={`absolute top-2 right-2 text-[10px] font-bold px-2 py-0.5 rounded-full z-10 ${qualityClass}`}
      >
        {movie.qualityLabel}
      </span>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-300 flex items-center justify-center">
        <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
          <div className="w-14 h-14 rounded-full border-2 border-white flex items-center justify-center backdrop-blur-sm bg-white/10">
            <Play className="w-6 h-6 text-white fill-white ml-0.5" />
          </div>
        </div>
      </div>

      {/* Bottom gradient + info */}
      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-3 pt-8">
        <p className="text-white font-semibold text-sm leading-tight truncate">
          {movie.title}
        </p>
        <p className="text-gray-400 text-xs mt-0.5">{movie.year}</p>
      </div>
    </button>
  );
}

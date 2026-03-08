import {
  useNavigate,
  useParams,
  useRouter,
  useSearch,
} from "@tanstack/react-router";
import { ArrowLeft, Film, Heart, Monitor, Sparkles, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useAppContext } from "../context/AppContext";
import type { Movie } from "../hooks/useMovies";

const OMDB_API_KEY = "986f8163";

async function fetchMovieById(imdbId: string): Promise<Movie | null> {
  try {
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&i=${imdbId}&plot=short`,
    );
    const data = await res.json();
    if (data.Response === "True") {
      return {
        imdbId: data.imdbID,
        title: data.Title,
        plot: data.Plot || "No description available.",
        year: data.Year,
        qualityLabel: "HD",
        genre: data.Genre || "Unknown",
        imdbRating: data.imdbRating || "N/A",
        poster: data.Poster !== "N/A" ? data.Poster : "",
      };
    }
  } catch {
    // ignore
  }
  return null;
}

const SEASON_COUNT = 10;
const EPISODE_COUNT = 24;

export function PlayerPage() {
  const { imdbId } = useParams({ from: "/player/$imdbId" });
  const router = useRouter();
  const navigate = useNavigate();
  const searchParams = useSearch({ from: "/player/$imdbId" });

  const type = searchParams.type ?? "movie";
  const season = searchParams.season ?? 1;
  const episode = searchParams.episode ?? 1;

  const { addFavorite, removeFavorite, isFavorite } = useAppContext();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);

  const seasonScrollRef = useRef<HTMLDivElement>(null);
  const episodeScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!imdbId) return;
    setLoading(true);
    fetchMovieById(imdbId).then((m) => {
      setMovie(m);
      setLoading(false);
    });
  }, [imdbId]);

  const fav = imdbId ? isFavorite(imdbId) : false;

  const handleFav = () => {
    if (!imdbId) return;
    if (fav) removeFavorite(imdbId);
    else addFavorite(imdbId);
  };

  const handleSeasonChange = (s: number) => {
    navigate({
      to: "/player/$imdbId",
      params: { imdbId },
      search: { type, season: s, episode: 1 },
    });
  };

  const handleEpisodeChange = (e: number) => {
    navigate({
      to: "/player/$imdbId",
      params: { imdbId },
      search: { type, season, episode: e },
    });
  };

  const isSeries = type === "series";

  const embedUrl = isSeries
    ? `https://www.2embed.cc/embedtv/${imdbId}&s=${season}&e=${episode}`
    : `https://www.2embed.cc/embed/${imdbId}`;

  if (!imdbId) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Invalid ID.</p>
      </main>
    );
  }

  const ContentIcon =
    type === "series"
      ? movie?.genre?.toLowerCase().includes("animation")
        ? Sparkles
        : Monitor
      : Film;

  return (
    <main data-ocid="player.page" className="min-h-screen pb-16">
      {/* Top bar */}
      <div className="px-4 md:px-6 pt-6 mb-6 flex items-center gap-3">
        <button
          type="button"
          data-ocid="player.secondary_button"
          onClick={() => router.history.back()}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border text-sm font-semibold text-foreground hover:bg-accent transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        {isSeries && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <ContentIcon className="w-4 h-4 text-primary" />
            <span>
              Season {season} &middot; Episode {episode}
            </span>
          </div>
        )}
      </div>

      {/* Player embed */}
      <div className="px-4 md:px-6 mb-4">
        <div className="w-full aspect-video rounded-2xl overflow-hidden bg-black">
          <iframe
            key={embedUrl}
            src={embedUrl}
            className="w-full h-full"
            allowFullScreen
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            title={isSeries ? "Series Player" : "Movie Player"}
          />
        </div>
      </div>

      {/* Season / Episode selectors for series */}
      {isSeries && (
        <div className="px-4 md:px-6 mb-6 space-y-3">
          {/* Season row */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              Season
            </p>
            <div
              ref={seasonScrollRef}
              data-ocid="player.season.select"
              className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide"
            >
              {Array.from({ length: SEASON_COUNT }, (_, i) => i + 1).map(
                (s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => handleSeasonChange(s)}
                    className={`flex-shrink-0 w-10 h-10 rounded-xl text-sm font-bold transition-all duration-200 border ${
                      s === season
                        ? "bg-primary text-primary-foreground border-primary shadow-green-glow-sm"
                        : "bg-secondary border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                    }`}
                    aria-label={`Season ${s}`}
                    aria-pressed={s === season}
                  >
                    {s}
                  </button>
                ),
              )}
            </div>
          </div>

          {/* Episode row */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              Episode
            </p>
            <div
              ref={episodeScrollRef}
              data-ocid="player.episode.select"
              className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide"
            >
              {Array.from({ length: EPISODE_COUNT }, (_, i) => i + 1).map(
                (ep) => (
                  <button
                    key={ep}
                    type="button"
                    onClick={() => handleEpisodeChange(ep)}
                    className={`flex-shrink-0 w-10 h-10 rounded-xl text-sm font-bold transition-all duration-200 border ${
                      ep === episode
                        ? "bg-primary text-primary-foreground border-primary shadow-green-glow-sm"
                        : "bg-secondary border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                    }`}
                    aria-label={`Episode ${ep}`}
                    aria-pressed={ep === episode}
                  >
                    {ep}
                  </button>
                ),
              )}
            </div>
          </div>
        </div>
      )}

      {/* Movie / Series info */}
      <div className="px-4 md:px-6">
        {loading ? (
          <div className="space-y-3">
            <div className="skeleton-pulse h-8 w-64 rounded-lg" />
            <div className="skeleton-pulse h-4 w-48 rounded-lg" />
            <div className="skeleton-pulse h-4 w-full rounded-lg" />
            <div className="skeleton-pulse h-4 w-3/4 rounded-lg" />
          </div>
        ) : movie ? (
          <div className="flex flex-col md:flex-row gap-6 max-w-4xl">
            {/* Poster thumbnail */}
            {movie.poster && (
              <div className="flex-shrink-0">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-32 md:w-40 rounded-xl shadow-card"
                />
              </div>
            )}

            <div className="flex-1">
              {/* Title */}
              <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                {movie.title}
              </h1>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-3 mb-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span className="font-semibold text-foreground">
                    {movie.imdbRating}
                  </span>
                </span>
                <span>•</span>
                <span>{movie.year}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <ContentIcon className="w-3.5 h-3.5" />
                  {movie.genre}
                </span>
              </div>

              {/* Plot */}
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                {movie.plot}
              </p>

              {/* Fav button */}
              <button
                type="button"
                data-ocid="player.primary_button"
                onClick={handleFav}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full border font-semibold text-sm transition-all duration-300 ${
                  fav
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-secondary text-foreground hover:border-primary/50 hover:text-primary"
                }`}
              >
                <Heart
                  className={`w-4 h-4 ${fav ? "fill-primary text-primary" : ""}`}
                />
                {fav ? "Remove from Favorites" : "Add to Favorites"}
              </button>
            </div>
          </div>
        ) : (
          <p className="text-muted-foreground">Details not available.</p>
        )}
      </div>
    </main>
  );
}

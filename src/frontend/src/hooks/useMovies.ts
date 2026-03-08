import { useCallback, useEffect, useState } from "react";
import { useActor } from "./useActor";

export interface Movie {
  imdbId: string;
  title: string;
  plot: string;
  year: string;
  qualityLabel: string;
  genre: string;
  imdbRating: string;
  poster: string;
}

const OMDB_API_KEY = "986f8163";
const OMDB_BASE = `https://www.omdbapi.com/?apikey=${OMDB_API_KEY}`;

const QUALITY_CYCLE = [
  "BluRay",
  "WebRip",
  "HDTC",
  "HD",
  "CAM",
  "BluRay",
  "WebRip",
  "HD",
];

const FEATURED_SEARCHES = [
  "The Dark Knight",
  "Inception",
  "Interstellar",
  "Avengers",
  "The Godfather",
  "Pulp Fiction",
  "Fight Club",
  "Forrest Gump",
];

const SEARCH_TERMS = ["action", "drama", "thriller", "comedy", "adventure"];

interface OmdbSearchResult {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  Type: string;
}

interface OmdbSearchResponse {
  Search?: OmdbSearchResult[];
  Response: string;
}

interface OmdbDetailResponse {
  imdbID: string;
  Title: string;
  Plot: string;
  Year: string;
  Genre: string;
  imdbRating: string;
  Poster: string;
  Response: string;
}

async function searchMovies(query: string): Promise<OmdbSearchResult[]> {
  try {
    const res = await fetch(
      `${OMDB_BASE}&s=${encodeURIComponent(query)}&type=movie`,
    );
    const data: OmdbSearchResponse = await res.json();
    if (data.Response === "True" && data.Search) {
      return data.Search;
    }
  } catch {
    // ignore
  }
  return [];
}

async function fetchMovieDetail(
  imdbId: string,
): Promise<OmdbDetailResponse | null> {
  try {
    const res = await fetch(`${OMDB_BASE}&i=${imdbId}&plot=short`);
    const data: OmdbDetailResponse = await res.json();
    if (data.Response === "True") return data;
  } catch {
    // ignore
  }
  return null;
}

export function useMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { actor } = useActor();

  const cacheToBackend = useCallback(
    async (movie: Movie) => {
      if (!actor) return;
      try {
        await actor.cacheMovie(movie);
      } catch {
        // non-blocking
      }
    },
    [actor],
  );

  const fetchAndBuildMovies = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // Fetch all search results in parallel
      const [featuredResults, termResults] = await Promise.all([
        Promise.all(FEATURED_SEARCHES.map((q) => searchMovies(q))),
        Promise.all(SEARCH_TERMS.map((q) => searchMovies(q))),
      ]);

      const allRaw = [...featuredResults.flat(), ...termResults.flat()];

      // Deduplicate by imdbID
      const seen = new Set<string>();
      const unique = allRaw.filter((m) => {
        if (seen.has(m.imdbID)) return false;
        seen.add(m.imdbID);
        return true;
      });

      // Fetch details for each unique movie (limit to 24 for performance)
      const toFetch = unique.slice(0, 24);
      const details = await Promise.all(
        toFetch.map((m) => fetchMovieDetail(m.imdbID)),
      );

      const builtMovies: Movie[] = details
        .filter((d): d is OmdbDetailResponse => d !== null)
        .map((d, idx) => ({
          imdbId: d.imdbID,
          title: d.Title,
          plot: d.Plot || "No description available.",
          year: d.Year,
          qualityLabel: QUALITY_CYCLE[idx % QUALITY_CYCLE.length],
          genre: d.Genre || "Unknown",
          imdbRating: d.imdbRating || "N/A",
          poster: d.Poster !== "N/A" ? d.Poster : "",
        }));

      setMovies(builtMovies);

      // Cache to backend non-blocking
      for (const m of builtMovies) {
        cacheToBackend(m);
      }
    } catch (err) {
      setError("Failed to load movies. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [cacheToBackend]);

  useEffect(() => {
    fetchAndBuildMovies();
  }, [fetchAndBuildMovies]);

  const searchMoviesQuery = useCallback(
    async (query: string): Promise<Movie[]> => {
      try {
        const results = await searchMovies(query);
        const unique = results.slice(0, 12);
        const details = await Promise.all(
          unique.map((m) => fetchMovieDetail(m.imdbID)),
        );
        return details
          .filter((d): d is OmdbDetailResponse => d !== null)
          .map((d, idx) => ({
            imdbId: d.imdbID,
            title: d.Title,
            plot: d.Plot || "No description available.",
            year: d.Year,
            qualityLabel: QUALITY_CYCLE[idx % QUALITY_CYCLE.length],
            genre: d.Genre || "Unknown",
            imdbRating: d.imdbRating || "N/A",
            poster: d.Poster !== "N/A" ? d.Poster : "",
          }));
      } catch {
        return [];
      }
    },
    [],
  );

  return {
    movies,
    loading,
    error,
    searchMovies: searchMoviesQuery,
    refetch: fetchAndBuildMovies,
  };
}

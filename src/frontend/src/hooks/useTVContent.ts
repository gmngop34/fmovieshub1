import { useCallback, useEffect, useState } from "react";
import type { Movie } from "./useMovies";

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

const TV_SEARCHES = [
  "breaking bad",
  "game of thrones",
  "the wire",
  "stranger things",
  "better call saul",
  "the office",
  "friends",
  "house of cards",
  "peaky blinders",
  "the boys",
  "dark",
  "mindhunter",
];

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

async function searchSeries(query: string): Promise<OmdbSearchResult[]> {
  try {
    const res = await fetch(
      `${OMDB_BASE}&s=${encodeURIComponent(query)}&type=series`,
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

async function fetchSeriesDetail(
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

export function useTVContent() {
  const [tvSeries, setTvSeries] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTVSeries = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const searchResults = await Promise.all(
        TV_SEARCHES.map((q) => searchSeries(q)),
      );

      const allRaw = searchResults.flat();

      const seen = new Set<string>();
      const unique = allRaw.filter((m) => {
        if (seen.has(m.imdbID)) return false;
        seen.add(m.imdbID);
        return true;
      });

      const toFetch = unique.slice(0, 20);
      const details = await Promise.all(
        toFetch.map((m) => fetchSeriesDetail(m.imdbID)),
      );

      const builtSeries: Movie[] = details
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

      setTvSeries(builtSeries);
    } catch (err) {
      setError("Failed to load TV series. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTVSeries();
  }, [fetchTVSeries]);

  const searchTV = useCallback(async (query: string): Promise<Movie[]> => {
    try {
      const results = await searchSeries(query);
      const unique = results.slice(0, 12);
      const details = await Promise.all(
        unique.map((m) => fetchSeriesDetail(m.imdbID)),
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
  }, []);

  return {
    tvSeries,
    loading,
    error,
    searchTV,
    refetch: fetchTVSeries,
  };
}

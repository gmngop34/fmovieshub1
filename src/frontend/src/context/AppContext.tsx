import type React from "react";
import { createContext, useCallback, useContext, useState } from "react";
import { useActor } from "../hooks/useActor";

interface AppContextType {
  sidebarOpen: boolean;
  openSidebar: () => void;
  closeSidebar: () => void;
  favorites: Set<string>;
  addFavorite: (imdbId: string) => void;
  removeFavorite: (imdbId: string) => void;
  isFavorite: (imdbId: string) => boolean;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const { actor } = useActor();

  const openSidebar = useCallback(() => setSidebarOpen(true), []);
  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  const addFavorite = useCallback(
    (imdbId: string) => {
      setFavorites((prev) => new Set([...prev, imdbId]));
      if (actor) {
        actor.addFavorite(imdbId).catch(console.error);
      }
    },
    [actor],
  );

  const removeFavorite = useCallback(
    (imdbId: string) => {
      setFavorites((prev) => {
        const next = new Set(prev);
        next.delete(imdbId);
        return next;
      });
      if (actor) {
        actor.removeFavorite(imdbId).catch(console.error);
      }
    },
    [actor],
  );

  const isFavorite = useCallback(
    (imdbId: string) => favorites.has(imdbId),
    [favorites],
  );

  return (
    <AppContext.Provider
      value={{
        sidebarOpen,
        openSidebar,
        closeSidebar,
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used inside AppProvider");
  return ctx;
}

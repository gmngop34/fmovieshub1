import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { FloatingContactButton } from "./components/app/FloatingContactButton";
import { Navbar } from "./components/app/Navbar";
import { Sidebar } from "./components/app/Sidebar";
import { AppProvider } from "./context/AppContext";
import { AnimePage } from "./pages/AnimePage";
import { HomePage } from "./pages/HomePage";
import { MoviesPage } from "./pages/MoviesPage";
import { PlayerPage } from "./pages/PlayerPage";
import { TVPage } from "./pages/TVPage";

// Root layout component
function RootLayout() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-background">
        <Navbar />
        <Sidebar />
        <div className="pt-16">
          <Outlet />
        </div>
        <FloatingContactButton />
        <footer className="border-t border-border mt-8 py-6 px-4 md:px-6">
          <div className="text-center text-muted-foreground text-xs">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </div>
        </footer>
      </div>
      <Toaster />
    </AppProvider>
  );
}

// Route definitions
const rootRoute = createRootRoute({ component: RootLayout });

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const moviesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/movies",
  component: MoviesPage,
  validateSearch: (search: Record<string, unknown>) => ({
    q: (search.q as string) || "",
    cat: (search.cat as string) || "",
  }),
});

const animeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/anime",
  component: AnimePage,
  validateSearch: (search: Record<string, unknown>) => ({
    q: (search.q as string) || "",
  }),
});

const tvRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/tv",
  component: TVPage,
  validateSearch: (search: Record<string, unknown>) => ({
    q: (search.q as string) || "",
  }),
});

const playerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/player/$imdbId",
  component: PlayerPage,
  validateSearch: (search: Record<string, unknown>) => ({
    type: (search.type as string) || "movie",
    season: Number(search.season) || 1,
    episode: Number(search.episode) || 1,
  }),
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  moviesRoute,
  animeRoute,
  tvRoute,
  playerRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}

import { useRouter } from "@tanstack/react-router";
import {
  Film,
  Home,
  Monitor,
  Sparkles,
  TrendingUp,
  Trophy,
  X,
} from "lucide-react";
import { useAppContext } from "../../context/AppContext";

const NAV_ITEMS = [
  { label: "Home", icon: Home, to: "/", search: undefined },
  {
    label: "Movies",
    icon: Film,
    to: "/movies",
    search: { cat: "", q: "" },
  },
  {
    label: "TV Series",
    icon: Monitor,
    to: "/tv",
    search: { q: "" },
  },
  {
    label: "Anime",
    icon: Sparkles,
    to: "/anime",
    search: { q: "" },
  },
  {
    label: "Trending",
    icon: TrendingUp,
    to: "/movies",
    search: { cat: "trending", q: "" },
  },
  {
    label: "Top IMDb",
    icon: Trophy,
    to: "/movies",
    search: { cat: "top", q: "" },
  },
] as const;

export function Sidebar() {
  const { sidebarOpen, closeSidebar } = useAppContext();
  const router = useRouter();

  const handleNav = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.search !== undefined) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      router.navigate({ to: item.to, search: item.search as any });
    } else {
      router.navigate({ to: item.to });
    }
    closeSidebar();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/70 z-40 transition-opacity duration-300 ${
          sidebarOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={closeSidebar}
        onKeyDown={(e) => e.key === "Escape" && closeSidebar()}
        aria-hidden="true"
      />

      {/* Sidebar panel */}
      <aside
        data-ocid="sidebar.panel"
        className={`fixed left-0 top-0 h-full w-72 z-50 bg-background border-r border-border transition-transform duration-300 ease-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Navigation sidebar"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border">
          <span className="font-display text-xl font-bold text-gradient-green">
            FreeMoviesHUB
          </span>
          <button
            type="button"
            data-ocid="sidebar.close_button"
            onClick={closeSidebar}
            className="p-2 rounded-lg hover:bg-secondary transition-colors"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Nav items */}
        <nav className="p-4 flex flex-col gap-1">
          {NAV_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            const isSection =
              item.label === "Movies" ||
              item.label === "TV Series" ||
              item.label === "Anime";

            return (
              <button
                type="button"
                key={item.label}
                data-ocid={`sidebar.link.${idx + 1}`}
                onClick={() => handleNav(item)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-all duration-200 text-left w-full group ${
                  isSection ? "font-bold" : "font-semibold"
                }`}
              >
                <Icon
                  className={`w-5 h-5 transition-colors ${
                    isSection
                      ? "text-primary group-hover:text-primary"
                      : "group-hover:text-primary"
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-6 left-0 right-0 px-6">
          <p className="text-muted-foreground text-xs text-center">
            Stream unlimited movies &amp; series free
          </p>
        </div>
      </aside>
    </>
  );
}

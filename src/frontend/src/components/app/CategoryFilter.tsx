interface CategoryFilterProps {
  active: string;
  onChange: (cat: string) => void;
}

const CATEGORIES = [
  { id: "featured", label: "Featured" },
  { id: "favorite", label: "Most Favorite" },
  { id: "top", label: "Top IMDb" },
];

export function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 flex-wrap">
      {CATEGORIES.map((cat, idx) => (
        <button
          type="button"
          key={cat.id}
          data-ocid={`filter.tab.${idx + 1}`}
          onClick={() => onChange(cat.id)}
          className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 border ${
            active === cat.id
              ? "bg-primary text-primary-foreground border-primary shadow-green-glow-sm"
              : "bg-transparent text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}

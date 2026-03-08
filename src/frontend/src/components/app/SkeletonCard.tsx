export function SkeletonCard() {
  return (
    <div
      className="skeleton-pulse rounded-xl overflow-hidden"
      style={{ aspectRatio: "2/3" }}
    >
      <div className="w-full h-full bg-secondary/50" />
    </div>
  );
}

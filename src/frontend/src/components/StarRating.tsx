interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md";
}

export function StarRating({
  rating,
  reviewCount,
  size = "sm",
}: StarRatingProps) {
  const stars = Array.from({ length: 5 }, (_, i) =>
    i < Math.floor(rating) ? "full" : i < rating ? "half" : "empty",
  );
  const starSize = size === "sm" ? "text-sm" : "text-base";
  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {stars.map((s, i) => (
          <span
            key={i.toString()}
            className={`${starSize} ${s === "full" ? "text-amber-400" : s === "half" ? "text-amber-300" : "text-stone-300"}`}
          >
            ★
          </span>
        ))}
      </div>
      {reviewCount !== undefined && (
        <span className="text-xs text-stone-500">({reviewCount})</span>
      )}
    </div>
  );
}

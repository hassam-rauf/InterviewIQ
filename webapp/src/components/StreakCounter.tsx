"use client";

export default function StreakCounter({
  current,
  longest,
}: {
  current: number;
  longest: number;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-3xl">&#128293;</span>
      <div>
        <p className="text-2xl font-bold">{current} day{current !== 1 && "s"}</p>
        <p className="text-xs text-muted">Best: {longest} days</p>
      </div>
    </div>
  );
}

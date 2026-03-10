import type { Relic } from "../types/relic";

type RelicCardProps = {
  relic: Relic;
};

function RelicCard({ relic }: RelicCardProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow">
      <h2 className="text-xl font-bold text-white">{relic.name}</h2>

      <p className="mt-1 text-sm text-slate-400">
        {relic.rarity} • {relic.class}
      </p>

      <p className="mt-3 text-slate-200">{relic.description}</p>

      {relic.tags && relic.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {relic.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-slate-800 px-2 py-1 text-xs text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default RelicCard;

import type { Card } from "../types/card";

type CardCardProps = {
  card: Card;
};

function CardCard({ card }: CardCardProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">{card.name}</h2>
          <p className="text-sm text-slate-400">
            {card.class} • {card.rarity} • {card.type}
          </p>
        </div>

        <div className="rounded-lg bg-slate-800 px-3 py-1 text-sm font-bold text-white">
          {card.cost}
        </div>
      </div>

      <p className="mt-3 text-slate-200">{card.description}</p>

      {card.tags && card.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {card.tags.map((tag) => (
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

export default CardCard;

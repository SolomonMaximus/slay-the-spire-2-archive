import { relics } from "../data/relics";
import RelicCard from "../components/RelicCard";

function RelicsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10 text-white">
      <h2 className="text-3xl font-bold">Relics</h2>

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {relics.map((relic) => (
          <RelicCard key={relic.id} relic={relic} />
        ))}
      </div>
    </section>
  );
}

export default RelicsPage;

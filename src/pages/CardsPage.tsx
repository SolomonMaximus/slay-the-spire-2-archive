import { cards } from "../data/cards";
import CardCard from "../components/CardCard";

function CardsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10 text-white">
      <h2 className="text-3xl font-bold">Cards</h2>

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <CardCard key={card.id} card={card} />
        ))}
      </div>
    </section>
  );
}

export default CardsPage;

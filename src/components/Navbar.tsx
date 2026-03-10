import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="border-b border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="text-2xl font-bold text-white">
          Spire Archive
        </Link>

        <nav className="flex gap-4 text-sm text-slate-300">
          <Link to="/" className="hover:text-white">
            Home
          </Link>
          <Link to="/cards" className="hover:text-white">
            Cards
          </Link>
          <Link to="/relics" className="hover:text-white">
            Relics
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;

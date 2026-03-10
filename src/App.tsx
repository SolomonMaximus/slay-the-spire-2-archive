import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import CardsPage from "./pages/CardsPage";
import RelicsPage from "./pages/RelicsPage";

function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/cards" element={<CardsPage />} />
        <Route path="/relics" element={<RelicsPage />} />
      </Routes>
    </div>
  );
}

export default App;

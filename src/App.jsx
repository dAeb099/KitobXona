import React from "react";
import { Link, Route, Routes } from "react-router-dom";
import Books from "./ui/Books";
import Index from "./ui/Index";
import Favorite from "./ui/Favorite";

const App = () => {
  return (
    <div>
      <header className="flex items-center justify-between px-5 py-2 bg-purple-300">
        <h2 className="font-bold text-2xl">KitobXona</h2>
        <ul className="flex items-center gap-5">
          <li>
            <Link to="/" className="underline font-bold">
              Bosh sahifa
            </Link>
          </li>
          <li>
            <Link to="/books" className="underline font-bold">
              Kitoblar
            </Link>
          </li>
          <li>
            <Link to="/favorite" className="underline font-bold">
              Sevimlilar
            </Link>
          </li>
        </ul>
      </header>

      <Routes>
        <Route index element={<Index />} />
        <Route path="/books" element={<Books />} />
        <Route path="/favorite" element={<Favorite />} />
      </Routes>
    </div>
  );
};

export default App;

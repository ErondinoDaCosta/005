import Accueil from "./pages/Accueil";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Catalogue from "./pages/Catalogue";
import Contact from "./pages/Contact";
import { useState } from "react";

export default function App() {
  // useState mantém a lista durante a sessão e atualiza os cartões quando ela muda.
  const [articles, setArticle] = useState([
    {
      id: 1,
      categorie: "Informatique",
      title: "IPHONE 18 PRO MAX",
      description: "AUTENTIQUE.",
      image: "https://www.worten.pt/i/83530b3b82d435c5c36d4b73e455508b97c57201",
      prix: 1000000,
    },
    {
      id: 2,
      categorie: "Cience",
      title: "Clavier magique",
      description: "AUTENTIQUE.",
      image: "https://www.worten.pt/i/d19f090b07c45dc745076fa6f8e953266e5d5331",
      prix: 1000,
    },
    {
      id: 3,
      categorie: "Informatique",
      title: "XBOX",
      description: "AUTENTIQUE.",
      image: "https://www.worten.pt/i/34dd0270194835af3cb0bc49001f6b0556681967",
      prix: 2000,
    },
  ]);

  const AddArticle = (newArticle) => {
    // Cria uma nova lista para o React detetar a mudança e renderizar o cartão.
    setArticle((previousArticles) => [...previousArticles, newArticle]);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <nav className="bg-slate-900 text-white shadow-md">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">

            <div className="flex gap-6">
              <Link to="/" >Accueil</Link>
              <Link to="/Catalogue">Catalogue</Link>
              <Link to="/Contact">Contact</Link>
            </div>
          </div>
        </nav>
        <main className="max-w-4xl mx-auto px-5 py-10 ">
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/Catalogue"   element={<Catalogue articles={articles} onAddArticle={AddArticle} />} />
            <Route path="/Contact" element={<Contact />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}


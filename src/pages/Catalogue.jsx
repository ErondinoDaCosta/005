import { useState } from "react";
import ArticleForm from "./components/ArticleForm";

function Catalogue({ articles, onAddArticle }) {

  const [formOpen, setOpenForm] = useState(false);
  // `null` significa que nenhum artigo está selecionado para ver os detalhes.
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <div className=" p-8 rounded-xl ">
      {/* Prioriza os detalhes; sem artigo selecionado, mostra o formulário ou o catálogo. */}
      {selectedArticle ? (
        <section className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          {/* Limpar o artigo selecionado faz o catálogo voltar a ser renderizado. */}
          <button
            type="button"
            className="mb-6 font-medium text-indigo-700 hover:text-indigo-900"
            onClick={() => setSelectedArticle(null)}
          >
            <span aria-hidden="true">←</span> Retour au catalogue
          </button>

          <div className="grid gap-6 sm:grid-cols-2">
            {/* Só tenta carregar a imagem quando o artigo tem uma imagem definida. */}
            {selectedArticle.image ? (
              <img
                className="h-64 w-full rounded-lg bg-slate-50 p-3 object-contain"
                src={selectedArticle.image}
                alt={selectedArticle.title}
              />
            ) : (
              <div className="flex h-64 items-center justify-center rounded-lg bg-slate-50 text-slate-500">
                Image non disponible
              </div>
            )}
            <div>
              <span className="text-xs font-medium uppercase text-indigo-600">
                {selectedArticle.categorie}
              </span>
              <h1 className="mt-2 text-2xl font-bold text-slate-900">
                {selectedArticle.title}
              </h1>
              {selectedArticle.description && (
                <p className="mt-4 text-slate-600">{selectedArticle.description}</p>
              )}
              <p className="mt-6 text-xl font-bold text-slate-900">
                {new Intl.NumberFormat("fr-FR").format(selectedArticle.prix)} FCFA
              </p>
            </div>
          </div>
        </section>
      ) : formOpen ? (
        <ArticleForm onSubmit={onAddArticle} setOpenForm={setOpenForm} />
      ) : (
        <>
          <div>
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold text-slate-900">
                Notre Catalogue
              </h1>
              <button className="rounded-2xl bg-green-500 px-4 py-3 font-medium text-white transition hover:bg-green-600"
                onClick={() => setOpenForm(true)}>
                Nouvel article +

              </button>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 border-amber-300 ">
              {articles.map((u) => (
                <div key={u.id} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                  {u.image && (
                    <img className="h-48 w-full rounded-lg bg-slate-50 p-3 object-contain" src={u.image} alt={u.title} />
                  )}
                  <span className=" text-xs font-medium uppercase text-indigo-600">{u.categorie}</span>
                  <h3 className="font-semibold">{u.title}</h3>
                  <p>{u.description}</p>
                  <p className="text-slate-600">
                    {new Intl.NumberFormat("fr-FR").format(u.prix)}FCFA
                  </p>
                  <div className="flex justify-center">
                    {/* Guarda o artigo clicado para abrir a respetiva vista de detalhes. */}
                    <button
                      className="bg-green-500 font-bold rounded-2xl w-32 h-12 hover:bg-green-300 transition-colors duration-300"
                      onClick={() => setSelectedArticle(u)}
                    >
                      Voir les details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

    </div>
  );
}

export default Catalogue
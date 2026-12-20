import { useState } from "react";

function ArticleForm({ onSubmit, setOpenForm }) {
  // Valores iniciais de cada campo do formulário.
  const emptyArticle = { title: "", categorie: "", prix: "", description: "" };

  // `form` guarda os valores digitados; `imageFile` guarda o ficheiro selecionado.
  const [form, setForm] = useState(emptyArticle);
  const [imageFile, setImageFile] = useState(null);

  // Atualiza no estado o campo identificado pelo atributo `name` do input.
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    // Impede o navegador de recarregar a página ao enviar o formulário.
    e.preventDefault();
    // Envia o artigo ao componente pai, onde a lista guardada em useState é atualizada.
    onSubmit({
      id: Date.now(),
      ...form,
      prix: Number(form.prix),
      // Cria um endereço temporário para a imagem selecionada no computador.
      image: imageFile ? URL.createObjectURL(imageFile) : "",
    });
    // Fecha o formulário para a renderização condicional voltar a mostrar o catálogo.
    setOpenForm(false);
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-lg space-y-4">
      <h2 className="text-xl font-bold text-slate-900">Ajouter un nouvel article</h2>

      <label className="block">
        Titre
        <input className="mt-1 w-full rounded-lg border p-2" type="text" name="title"
          value={form.title} onChange={handleChange} placeholder="Ex: Souris" required />
      </label>

      <label className="block">
        Catégorie
        <input className="mt-1 w-full rounded-lg border p-2" type="text" name="categorie"
          value={form.categorie} onChange={handleChange} placeholder="Ex: Informatique" required />
      </label>

      <label className="block">
        Prix (en FCFA)
        <input className="mt-1 w-full rounded-lg border p-2" type="number" name="prix" min="0"
          value={form.prix} onChange={handleChange} placeholder="Ex: 15000" required />
      </label>

      <label className="block">
        Image
        <input
          className="mt-1 block w-full cursor-pointer rounded-lg border border-slate-300 bg-white p-2 text-sm text-slate-600 file:mr-4 file:rounded-md file:border-0 file:bg-indigo-600 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-indigo-700"
          type="file" accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0] ?? null)}
        />
      </label>

      <label className="block">
        Description
        <textarea className="mt-1 w-full rounded-lg border p-2" name="description" rows="3"
          value={form.description} onChange={handleChange} />
      </label>

      <div className="flex gap-3 justify-end">
        <button className="py-2 px-2 rounded-xl bg-green-600" type="button"
          onClick={() => setOpenForm(false)}>Fermer</button>
        <button className="py-2 px-2 rounded-xl bg-green-600" type="submit">
          Enregistrer l'article
        </button>
      </div>
    </form>
  );
}

export default ArticleForm;
"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { basePath } from "@/lib/site";
import Fuse from "fuse.js";
import { Grid2X2, List, RotateCcw, SlidersHorizontal } from "lucide-react";
import { authors, books, categories, categoryName, normalizeText, saudiAuthorNames } from "@/lib/catalog";
import { BookCard } from "@/components/book-card";
import { SearchBar } from "@/components/search-bar";

const documents = books.map((book) => ({
  book,
  title: normalizeText(book.title),
  originalTitle: normalizeText(book.titleAr ?? book.originalTitle ?? ""),
  author: normalizeText(book.author ?? ""),
  authorAr: normalizeText(book.authorAr ?? ""),
  translator: normalizeText(book.translator ?? ""),
  publisher: normalizeText(book.publisher ?? ""),
  category: normalizeText(`${categoryName(book.category)} ${book.category}`),
  subjects: normalizeText([...book.subcategories, ...book.tags].join(" ")),
}));

export function Catalog() {
  const pathname = usePathname();
  const initialSearchParams = useSearchParams();
  const [searchParams, setSearchParams] = useState(() => new URLSearchParams(initialSearchParams.toString()));
  const [visible, setVisible] = useState(12);
  useEffect(() => {
    const syncWithHistory = () => setSearchParams(new URLSearchParams(window.location.search));
    window.addEventListener("popstate", syncWithHistory);
    return () => window.removeEventListener("popstate", syncWithHistory);
  }, []);
  const query = searchParams.get("q") ?? "";
  const category = searchParams.get("categoria") ?? "";
  const subcategory = searchParams.get("subcategoria") ?? "";
  const author = searchParams.get("autor") ?? "";
  const translator = searchParams.get("tradutor") ?? "";
  const publisher = searchParams.get("editora") ?? "";
  const level = searchParams.get("nivel") ?? "";
  const format = searchParams.get("formato") ?? "";
  const order = searchParams.get("ordem") ?? "relevancia";
  const view = searchParams.get("visao") === "lista" ? "list" : "grid";
  const fuse = useMemo(() => new Fuse(documents, {
    keys: [{ name: "title", weight: 4 }, { name: "originalTitle", weight: 2 }, { name: "author", weight: 2 }, { name: "authorAr", weight: 2 }, "translator", "publisher", "category", "subjects"],
    threshold: 0.32,
    ignoreLocation: true,
    includeScore: true,
  }), []);
  const translators = useMemo(() => [...new Set(books.map((book) => book.translator).filter(Boolean))].sort() as string[], []);
  const publishers = useMemo(() => [...new Set(books.map((book) => book.publisher).filter(Boolean))].sort() as string[], []);
  const selectedCategory = categories.find((item) => item.slug === category);

  const filtered = useMemo(() => {
    const normalizedQuery = normalizeText(query);
    const searched = normalizedQuery.length >= 2 ? fuse.search(normalizedQuery).map((result) => result.item.book) : books;
    const result = searched.filter((book) =>
      (!category || book.category === category) &&
      (!subcategory || book.subcategories.includes(subcategory)) &&
      (!author || book.author === author) &&
      (!translator || book.translator === translator) &&
      (!publisher || book.publisher === publisher) &&
      (!level || book.readingLevel === level) &&
      (!format || book.fileFormat === format)
    );
    return [...result].sort((a, b) => {
      if (order === "az") return a.title.localeCompare(b.title, "pt-BR");
      if (order === "za") return b.title.localeCompare(a.title, "pt-BR");
      if (order === "recentes") return (b.createdAt ?? "").localeCompare(a.createdAt ?? "");
      return Number(saudiAuthorNames.has(b.author ?? "")) - Number(saudiAuthorNames.has(a.author ?? "")) || a.title.localeCompare(b.title, "pt-BR");
    });
  }, [author, category, format, fuse, level, order, publisher, query, subcategory, translator]);

  function update(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value); else params.delete(key);
    if (key === "categoria") params.delete("subcategoria");
    setVisible(12);
    setSearchParams(params);
    window.history.replaceState(null, "", `${basePath}${pathname}${params.size ? `?${params.toString()}` : ""}`);
  }

  function clearFilters() {
    setVisible(12);
    setSearchParams(new URLSearchParams());
    window.history.replaceState(null, "", `${basePath}${pathname}`);
  }

  const activeFilters = [query, category, subcategory, author, translator, publisher, level, format].filter(Boolean).length;
  return (
    <div>
      <div className="rounded-2xl border border-navy/10 bg-beige/60 p-4 sm:p-5">
        <SearchBar key={query} initialQuery={query} compact />
        <div className="mt-5 flex items-center gap-2 border-t border-navy/10 pt-4 text-navy"><SlidersHorizontal size={18} /><h2 className="text-sm font-extrabold">Filtrar o acervo</h2>{activeFilters > 0 && <span className="rounded-full bg-navy px-2 py-0.5 text-[11px] font-bold text-white">{activeFilters}</span>}</div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="filter-label">Categoria
            <select className="filter-select" aria-label="Categoria" value={category} onChange={(event) => update("categoria", event.target.value)}><option value="">Todas as categorias</option>{categories.map((item) => <option key={item.slug} value={item.slug}>{item.shortName} — {item.nameAr}</option>)}</select>
          </label>
          {selectedCategory && selectedCategory.subcategories.length > 0 && <label className="filter-label">Subcategoria
            <select className="filter-select" aria-label="Subcategoria" value={subcategory} onChange={(event) => update("subcategoria", event.target.value)}><option value="">Todas as subcategorias</option>{selectedCategory.subcategories.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}</select>
          </label>}
          <label className="filter-label">Autor
            <select className="filter-select" aria-label="Autor" value={author} onChange={(event) => update("autor", event.target.value)}><option value="">Todos os autores</option>{authors.filter((item) => item.roles.includes("author")).map((item) => <option key={item.slug} value={item.name}>{item.name}</option>)}</select>
          </label>
          {translators.length > 0 && <label className="filter-label">Tradutor<select className="filter-select" aria-label="Tradutor" value={translator} onChange={(event) => update("tradutor", event.target.value)}><option value="">Todos os tradutores</option>{translators.map((item) => <option key={item}>{item}</option>)}</select></label>}
          {publishers.length > 0 && <label className="filter-label">Editora<select className="filter-select" aria-label="Editora" value={publisher} onChange={(event) => update("editora", event.target.value)}><option value="">Todas as editoras</option>{publishers.map((item) => <option key={item}>{item}</option>)}</select></label>}
          <label className="filter-label">Nível de leitura
            <select className="filter-select" aria-label="Nível de leitura" value={level} onChange={(event) => update("nivel", event.target.value)}><option value="">Todos os níveis</option><option>Iniciante</option><option>Intermediário</option><option>Avançado</option></select>
          </label>
          <label className="filter-label">Formato
            <select className="filter-select" aria-label="Formato" value={format} onChange={(event) => update("formato", event.target.value)}><option value="">Todos os formatos</option><option value="PDF">PDF</option><option value="HTML">Leitura online</option><option value="DOC">DOC</option><option value="DOCX">DOCX</option></select>
          </label>
          <label className="filter-label">Ordenar por
            <select className="filter-select" aria-label="Ordenar por" value={order} onChange={(event) => update("ordem", event.target.value)}><option value="relevancia">Mais relevantes</option><option value="recentes">Adicionados recentemente</option><option value="az">Título de A a Z</option><option value="za">Título de Z a A</option></select>
          </label>
        </div>
      </div>
      <div className="mb-6 mt-7 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-500" aria-live="polite"><strong className="font-extrabold text-navy">{filtered.length}</strong> {filtered.length === 1 ? "obra encontrada" : "obras encontradas"}{query && <> para <strong className="text-navy">“{query}”</strong></>}</p>
        <div className="flex items-center gap-2">
          {activeFilters > 0 && <button type="button" onClick={clearFilters} className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold text-institutional hover:bg-blue-soft"><RotateCcw size={15} />Limpar filtros</button>}
          <div className="flex rounded-xl border border-slate-200 bg-white p-1" aria-label="Modo de visualização">
            <button type="button" onClick={() => update("visao", "grade")} aria-label="Visualizar em grade" aria-pressed={view === "grid"} className={`rounded-lg p-2 ${view === "grid" ? "bg-navy text-white" : "text-slate-500 hover:bg-slate-50"}`}><Grid2X2 size={18} /></button>
            <button type="button" onClick={() => update("visao", "lista")} aria-label="Visualizar em lista" aria-pressed={view === "list"} className={`rounded-lg p-2 ${view === "list" ? "bg-navy text-white" : "text-slate-500 hover:bg-slate-50"}`}><List size={19} /></button>
          </div>
        </div>
      </div>
      {filtered.length > 0 ? (
        <>
          <div className={view === "grid" ? "book-grid" : "space-y-4"}>
            {filtered.slice(0, visible).map((book, index) => <BookCard key={book.id} book={book} layout={view} priority={index < 4} />)}
          </div>
          {visible < filtered.length && <div className="mt-10 text-center"><button type="button" onClick={() => setVisible((count) => count + 12)} className="button-secondary min-h-12 px-6 text-sm">Carregar mais livros<span className="text-slate-400">({filtered.length - visible})</span></button></div>}
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-16 text-center"><h2 className="text-xl font-extrabold text-navy">Nenhuma obra encontrada</h2><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">Tente outro termo, verifique a grafia ou remova alguns filtros para ampliar a pesquisa.</p><button type="button" onClick={clearFilters} className="button-primary mt-5 min-h-11 px-5 text-sm">Ver todo o acervo</button></div>
      )}
    </div>
  );
}

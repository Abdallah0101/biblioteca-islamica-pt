"use client";

import { FormEvent, KeyboardEvent, useMemo, useRef, useState } from "react";
import { basePath } from "@/lib/site";
import Fuse from "fuse.js";
import { ArrowUpRight, Search, UserRound } from "lucide-react";
import { books, categoryName, normalizeText } from "@/lib/catalog";

const documents = books.map((book) => ({
  book,
  title: normalizeText(book.title),
  originalTitle: normalizeText(book.titleAr ?? book.originalTitle ?? ""),
  author: normalizeText(book.author ?? ""),
  authorAr: normalizeText(book.authorAr ?? ""),
  translator: normalizeText(book.translator ?? ""),
  category: normalizeText(`${categoryName(book.category)} ${book.category}`),
  subjects: normalizeText([...book.subcategories, ...book.tags].join(" ")),
}));

function navigate(path: string) {
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  window.location.assign(`${basePath}${path}`);
}

export function SearchBar({ initialQuery = "", compact = false }: { initialQuery?: string; compact?: boolean }) {
  const [query, setQuery] = useState(initialQuery);
  const [focused, setFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const fuse = useMemo(() => new Fuse(documents, {
    keys: [{ name: "title", weight: 4 }, { name: "originalTitle", weight: 2 }, { name: "author", weight: 2 }, { name: "authorAr", weight: 2 }, "translator", "category", "subjects"],
    threshold: 0.32,
    ignoreLocation: true,
    includeScore: true,
  }), []);
  const suggestions = useMemo(() => {
    const normalized = normalizeText(query);
    if (normalized.length < 2) return [];
    return fuse.search(normalized).slice(0, 6).map((result) => result.item.book);
  }, [fuse, query]);

  function submit(event: FormEvent) {
    event.preventDefault();
    const value = query.trim();
    setFocused(false);
    inputRef.current?.blur();
    navigate(value ? `/livros/?q=${encodeURIComponent(value)}` : "/livros/");
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" && suggestions.length) {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % suggestions.length);
    } else if (event.key === "ArrowUp" && suggestions.length) {
      event.preventDefault();
      setActiveIndex((index) => (index <= 0 ? suggestions.length - 1 : index - 1));
    } else if (event.key === "Enter" && activeIndex >= 0 && suggestions[activeIndex]) {
      event.preventDefault();
      setFocused(false);
      navigate(`/livros/${suggestions[activeIndex].slug}/`);
    } else if (event.key === "Escape") {
      setFocused(false);
      setActiveIndex(-1);
    }
  }

  const showSuggestions = focused && suggestions.length > 0;
  return (
    <div className={`relative w-full ${compact ? "max-w-xl" : "mx-auto max-w-[720px]"}`}>
      <form onSubmit={submit} role="search" className={`flex items-center rounded-full bg-white p-1.5 shadow-[0_12px_35px_rgba(16,27,76,0.14)] ring-1 ring-navy/10 transition focus-within:ring-2 focus-within:ring-sky ${compact ? "h-12" : "h-[58px]"}`}>
        <Search className="ml-3 shrink-0 text-navy" size={compact ? 20 : 23} strokeWidth={1.8} aria-hidden="true" />
        <label htmlFor={compact ? "catalog-search" : "hero-search"} className="sr-only">Buscar livros</label>
        <input
          ref={inputRef}
          id={compact ? "catalog-search" : "hero-search"}
          type="search"
          value={query}
          onChange={(event) => { setQuery(event.target.value); setActiveIndex(-1); }}
          onFocus={() => setFocused(true)}
          onBlur={() => window.setTimeout(() => setFocused(false), 140)}
          onKeyDown={onKeyDown}
          placeholder="Busque livros islâmicos em português..."
          autoComplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={showSuggestions}
          aria-controls="search-suggestions"
          aria-activedescendant={activeIndex >= 0 ? `suggestion-${activeIndex}` : undefined}
          className="h-full min-w-0 flex-1 bg-transparent px-3 text-[14px] text-navy outline-none placeholder:text-slate-400 sm:px-4 sm:text-base"
        />
        <button type="submit" aria-label="Pesquisar no acervo" className="inline-flex h-full w-12 shrink-0 items-center justify-center rounded-full bg-navy text-white transition hover:bg-institutional sm:w-14">
          <Search size={21} strokeWidth={2.2} />
        </button>
      </form>
      {showSuggestions && (
        <div id="search-suggestions" role="listbox" className="absolute inset-x-0 top-[calc(100%+10px)] z-30 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 text-left shadow-2xl">
          <p className="px-3 pb-2 pt-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">Sugestões do acervo</p>
          {suggestions.map((book, index) => (
            <button
              key={book.id}
              id={`suggestion-${index}`}
              type="button"
              role="option"
              aria-selected={activeIndex === index}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => { setFocused(false); navigate(`/livros/${book.slug}/`); }}
              onMouseEnter={() => setActiveIndex(index)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${activeIndex === index ? "bg-blue-soft" : "hover:bg-slate-50"}`}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy/5 text-institutional">{book.author ? <UserRound size={17} /> : <Search size={17} />}</span>
              <span className="min-w-0 flex-1"><span className="block truncate text-sm font-bold text-navy">{book.title}</span><span className="mt-0.5 block truncate text-xs text-slate-500">{book.author ? `${book.author} · ${book.authorAr}` : categoryName(book.category)}</span></span>
              <ArrowUpRight size={16} className="shrink-0 text-slate-400" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

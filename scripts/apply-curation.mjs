import { readFile, writeFile } from "node:fs/promises";

const root = new URL("../src/data/", import.meta.url);
const importedBooks = JSON.parse(await readFile(new URL("books.json", root), "utf8"))
  .filter((book) => book.id.startsWith("muslim-library-"));
const supplementalBooks = JSON.parse(await readFile(new URL("supplemental-books.json", root), "utf8"));
const books = [...importedBooks, ...supplementalBooks];
const curation = JSON.parse(await readFile(new URL("curation.json", root), "utf8"));
const categories = JSON.parse(await readFile(new URL("categories.json", root), "utf8"));
const ids = new Set(books.map((book) => book.id));
const missing = books.filter((book) => !curation[book.id]);
const extra = Object.keys(curation).filter((id) => !ids.has(id));
if (missing.length || extra.length) {
  throw new Error(`Curadoria divergente. Sem dados: ${missing.map((book) => book.id).join(", ")}. Sem livro: ${extra.join(", ")}`);
}

function slugify(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const authorsMap = new Map();
const curatedBooks = books.map((book) => {
  const { saudi, ...metadata } = curation[book.id];
  const curated = { ...book, ...metadata, reviewStatus: "reviewed" };
  const current = authorsMap.get(curated.author) || {
    slug: slugify(curated.author),
    name: curated.author,
    nameAr: curated.authorAr,
    bookIds: [],
    roles: ["author"],
    saudi: Boolean(saudi),
  };
  current.bookIds.push(book.id);
  current.saudi ||= Boolean(saudi);
  authorsMap.set(curated.author, current);
  return curated;
});

curatedBooks.sort((a, b) => Number(Boolean(curation[b.id].saudi)) - Number(Boolean(curation[a.id].saudi)) || a.title.localeCompare(b.title, "pt-BR"));
const usedCategories = new Set(curatedBooks.map((book) => book.category));
const populatedCategories = categories.filter((category) => usedCategories.has(category.slug));
const authors = [...authorsMap.values()].sort((a, b) => Number(b.saudi) - Number(a.saudi) || a.name.localeCompare(b.name, "pt-BR"));
await writeFile(new URL("books.json", root), `${JSON.stringify(curatedBooks, null, 2)}\n`);
await writeFile(new URL("authors.json", root), `${JSON.stringify(authors, null, 2)}\n`);
await writeFile(new URL("categories.json", root), `${JSON.stringify(populatedCategories, null, 2)}\n`);
console.log(`Curadoria aplicada: ${curatedBooks.length} obras, ${authors.length} autores/equipes e ${populatedCategories.length} categorias com livros; ${authors.filter((author) => author.saudi).length} registros sauditas.`);

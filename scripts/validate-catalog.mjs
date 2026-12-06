import { readFile } from "node:fs/promises";

const root = new URL("../src/data/", import.meta.url);
const books = JSON.parse(await readFile(new URL("books.json", root), "utf8"));
const categories = JSON.parse(await readFile(new URL("categories.json", root), "utf8"));
const categorySlugs = new Set(categories.map((category) => category.slug));
const errors = [];
const ids = new Set();
const slugs = new Set();

if (!Array.isArray(books) || books.length === 0) errors.push("O catálogo está vazio.");
for (const book of books) {
  if (!book.id || !book.slug || !book.title || !book.sourceUrl) errors.push(`Campos obrigatórios ausentes: ${book.id || book.title}`);
  if (!book.titleAr) errors.push(`Título árabe ausente: ${book.title}`);
  if (!book.author || !book.authorAr) errors.push(`Autor/equipe ou nome árabe ausente: ${book.title}`);
  if (book.reviewStatus !== "reviewed") errors.push(`Revisão bibliográfica pendente: ${book.title}`);
  if (ids.has(book.id)) errors.push(`ID duplicado: ${book.id}`);
  if (slugs.has(book.slug)) errors.push(`Slug duplicado: ${book.slug}`);
  ids.add(book.id);
  slugs.add(book.slug);
  if (!categorySlugs.has(book.category)) errors.push(`Categoria inválida em ${book.title}: ${book.category}`);
  for (const field of ["sourceUrl", "pdfUrl", "readUrl", "downloadUrl"]) {
    if (book[field] && !/^https:\/\//.test(book[field])) errors.push(`URL inválida em ${book.title}: ${field}`);
  }
  if (book.coverUrl && !/^https:\/\//.test(book.coverUrl) && !/^\/covers\/[a-z0-9-]+\.webp$/.test(book.coverUrl)) errors.push(`Capa inválida em ${book.title}`);
  if (book.linkStatus === "broken" && book.downloadAllowed) errors.push(`Download quebrado continua habilitado: ${book.title}`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`Catálogo válido: ${books.length} obras, ${ids.size} IDs e ${slugs.size} slugs únicos.`);

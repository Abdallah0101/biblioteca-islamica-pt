import booksData from "@/data/books.json";
import authorsData from "@/data/authors.json";
import categoriesData from "@/data/categories.json";
import type { Author, Book, Category } from "@/lib/types";

export const books = booksData as Book[];
export const authors = authorsData as Author[];
export const categories = categoriesData as Category[];
export const saudiAuthorNames = new Set(authors.filter((author) => author.saudi).map((author) => author.name));

export const primaryCategorySlugs = [
  "alcorao",
  "hadith",
  "aqidah",
  "fiqh",
  "historia",
  "sirah",
  "infantil",
];

export function getBook(slug: string) {
  return books.find((book) => book.slug === slug);
}

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getAuthor(slug: string) {
  return authors.find((author) => author.slug === slug);
}

export function categoryName(slug: string) {
  return getCategory(slug)?.shortName ?? slug;
}

export function categoryNameAr(slug: string) {
  return getCategory(slug)?.nameAr ?? slug;
}

export function booksInCategory(slug: string) {
  return books.filter((book) => book.category === slug);
}

export function booksByIds(ids: string[]) {
  const order = new Map(ids.map((id, index) => [id, index]));
  return books.filter((book) => order.has(book.id)).sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
}

export function normalizeText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR")
    .replace(/[^a-z0-9\u0600-\u06ff]+/g, " ")
    .trim();
}

export const bookTypes = {
  book: "Livro",
  volume: "Volume",
  summary: "Resumo",
  article: "Artigo",
  booklet: "Folheto",
  academic: "Pesquisa acadêmica",
} as const;

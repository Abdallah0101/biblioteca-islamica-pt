import type { MetadataRoute } from "next";
import { authors, books, categories } from "@/lib/catalog";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/livros/", "/categorias/", "/autores/", "/sobre/", "/contato/", "/direitos-autorais/", "/privacidade/", "/termos/"];
  return [
    ...staticRoutes.map((route) => ({ url: absoluteUrl(route), changeFrequency: route === "" ? "weekly" as const : "monthly" as const, priority: route === "" ? 1 : 0.7 })),
    ...books.map((book) => ({ url: absoluteUrl(`/livros/${book.slug}/`), lastModified: book.updatedAt ?? undefined, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...categories.map((category) => ({ url: absoluteUrl(`/categorias/${category.slug}/`), changeFrequency: "monthly" as const, priority: 0.6 })),
    ...authors.map((author) => ({ url: absoluteUrl(`/autores/${author.slug}/`), changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}

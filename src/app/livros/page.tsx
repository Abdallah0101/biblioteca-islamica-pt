import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalog } from "@/components/catalog";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Livros islâmicos em português",
  description: "Pesquise e explore livros islâmicos gratuitos em português por categoria, autor, nível e formato.",
  alternates: { canonical: "/livros/" },
};

export default function BooksPage() {
  return (
    <>
      <PageHero eyebrow="Acervo digital" title="Biblioteca" arabic="المكتبة" description="Explore livros islâmicos em português. Pesquise por título, autor ou assunto e acesse diretamente a leitura e o download na fonte original." />
      <div className="site-container section-padding">
        <Suspense fallback={<div className="h-52 animate-pulse rounded-2xl bg-slate-100" aria-label="Carregando catálogo" />}><Catalog /></Suspense>
      </div>
    </>
  );
}

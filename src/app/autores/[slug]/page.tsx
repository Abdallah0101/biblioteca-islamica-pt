import type { Metadata } from "next";
import { Link } from "@/components/static-link";
import { notFound } from "next/navigation";
import { ArrowLeft, UserRound } from "lucide-react";
import { BookCard } from "@/components/book-card";
import { PageHero } from "@/components/page-hero";
import { authors, booksByIds, getAuthor } from "@/lib/catalog";

export const dynamicParams = false;
export function generateStaticParams() { return authors.map((author) => ({ slug: author.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const author = getAuthor((await params).slug);
  return author ? { title: `Livros de ${author.name}`, description: `Obras de ${author.name} disponíveis na Biblioteca Islâmica em Português.`, alternates: { canonical: `/autores/${author.slug}/` } } : {};
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const author = getAuthor((await params).slug);
  if (!author) notFound();
  const books = booksByIds(author.bookIds);
  return (
    <>
      <PageHero eyebrow="Autor no acervo" title={author.name} arabic={author.nameAr} description={`${books.length} ${books.length === 1 ? "obra disponível" : "obras disponíveis"} em português na biblioteca.`}><Link href="/autores/" className="inline-flex items-center gap-2 text-sm font-bold text-institutional"><ArrowLeft size={16} />Todos os autores</Link></PageHero>
      <div className="site-container section-padding">
        <div className="mb-8 flex items-center gap-4 rounded-2xl bg-beige p-5"><span className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-institutional shadow-sm"><UserRound size={27} /></span><p className="text-sm leading-6 text-slate-600">As informações apresentadas limitam-se aos dados bibliográficos publicados pelas fontes das obras.</p></div>
        <div className="book-grid">{books.map((book) => <BookCard key={book.id} book={book} />)}</div>
      </div>
    </>
  );
}

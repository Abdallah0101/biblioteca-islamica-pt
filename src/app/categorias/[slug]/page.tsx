import type { Metadata } from "next";
import { Link } from "@/components/static-link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { BookCard } from "@/components/book-card";
import { PageHero } from "@/components/page-hero";
import { booksInCategory, categories, getCategory } from "@/lib/catalog";

export const dynamicParams = false;
export function generateStaticParams() { return categories.map((category) => ({ slug: category.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const category = getCategory((await params).slug);
  if (!category) return {};
  return { title: category.name, description: category.description, alternates: { canonical: `/categorias/${category.slug}/` } };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const category = getCategory((await params).slug);
  if (!category) notFound();
  const books = booksInCategory(category.slug);
  return (
    <>
      <PageHero eyebrow="Categoria da biblioteca" title={category.name} arabic={category.nameAr} description={category.description}>
        <p className="text-sm font-bold text-institutional">{books.length} {books.length === 1 ? "obra disponível" : "obras disponíveis"}</p>
      </PageHero>
      <div className="site-container section-padding">
        {category.subcategories.length > 0 && <div className="mb-8 flex flex-wrap gap-2">{category.subcategories.map((subcategory) => <Link key={subcategory.slug} href={`/livros/?categoria=${category.slug}&subcategoria=${subcategory.slug}`} className="button-secondary min-h-10 px-4 text-xs">{subcategory.name}<ArrowRight size={14} /></Link>)}</div>}
        {books.length ? <div className="book-grid">{books.map((book) => <BookCard key={book.id} book={book} />)}</div> : <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center"><h2 className="text-xl font-bold text-navy">Categoria preparada para novas obras</h2><p className="mt-2 text-sm text-slate-500">Nenhum registro verificado desta categoria está disponível no catálogo atual.</p><Link href="/livros/" className="button-primary mt-5 min-h-11 px-5 text-sm">Explorar todo o acervo</Link></div>}
      </div>
    </>
  );
}

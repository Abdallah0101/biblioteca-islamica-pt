import type { Metadata } from "next";
import { Link } from "@/components/static-link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BookOpen, Building2, CalendarDays, Download, ExternalLink, FileText, Languages, Layers3, UserRound } from "lucide-react";
import { BookCard } from "@/components/book-card";
import { BookCover } from "@/components/book-cover";
import { ShareButton } from "@/components/share-button";
import { authors, bookTypes, books, categoryName, categoryNameAr, getBook, getCategory } from "@/lib/catalog";
import { absoluteUrl } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return books.map((book) => ({ slug: book.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const book = getBook((await params).slug);
  if (!book) return {};
  const description = `${book.title}${book.author ? `, de ${book.author}` : ""}. Acesse a obra em português pela fonte ${book.sourceName}.`;
  return {
    title: book.title,
    description,
    alternates: { canonical: `/livros/${book.slug}/` },
    openGraph: { type: "book", title: book.title, description, url: `/livros/${book.slug}/`, images: book.coverUrl ? [{ url: book.coverUrl, alt: `Capa de ${book.title}` }] : undefined },
  };
}

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const book = getBook((await params).slug);
  if (!book) notFound();
  const related = books.filter((item) => item.category === book.category && item.id !== book.id).slice(0, 5);
  const downloadUrl = book.downloadAllowed && book.linkStatus === "valid" ? book.pdfUrl ?? book.downloadUrl : null;
  const authorSlug = authors.find((author) => author.name === book.author)?.slug;
  const category = getCategory(book.category);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    alternateName: book.titleAr ?? book.originalTitle ?? undefined,
    author: book.author ? { "@type": "Person", name: book.author } : undefined,
    translator: book.translator ? { "@type": "Person", name: book.translator } : undefined,
    inLanguage: "pt-BR",
    bookFormat: "https://schema.org/EBook",
    image: book.coverUrl ?? undefined,
    numberOfPages: book.pageCount ?? undefined,
    datePublished: book.publicationYear ?? undefined,
    isAccessibleForFree: true,
    url: absoluteUrl(`/livros/${book.slug}/`),
    sameAs: book.sourceUrl,
    provider: { "@type": "Organization", name: book.sourceName, url: book.sourceUrl },
  };
  const details = [
    { label: "Autor", value: book.author, icon: UserRound, href: authorSlug ? `/autores/${authorSlug}/` : undefined },
    { label: "Tradutor", value: book.translatorAr ? `${book.translator} — ${book.translatorAr}` : book.translator, icon: Languages },
    { label: "Editora", value: book.publisher, icon: Building2 },
    { label: "Ano de publicação", value: book.publicationYear?.toString(), icon: CalendarDays },
    { label: "Páginas", value: book.pageCount?.toString(), icon: FileText },
    { label: "Idioma", value: "Português", icon: Languages },
    { label: "Tipo de material", value: bookTypes[book.type], icon: BookOpen },
    { label: "Nível de leitura", value: book.readingLevel, icon: Layers3 },
    { label: "Formato", value: book.fileFormat, icon: FileText },
  ].filter((item) => item.value);

  return (
    <>
      <div className="border-b border-slate-200 bg-white">
        <div className="site-container py-4 text-sm"><Link href="/livros/" className="inline-flex items-center gap-2 font-bold text-institutional hover:text-navy"><ArrowLeft size={17} />Voltar à biblioteca</Link></div>
      </div>
      <div className="site-container py-8 sm:py-12">
        <div className="grid gap-9 lg:grid-cols-[290px_1fr] xl:gap-14">
          <aside>
            <div className="mx-auto w-[240px] sm:w-[280px] lg:w-full"><BookCover book={book} priority className="shadow-[0_18px_45px_rgba(16,27,76,.22)]" /></div>
            <div className="mx-auto mt-6 max-w-[320px] space-y-3 lg:max-w-none">
              {book.readUrl && <a href={book.readUrl} target="_blank" rel="noopener noreferrer" className="button-primary min-h-12 w-full px-5 text-sm"><BookOpen size={18} />Ler online<ExternalLink size={15} /></a>}
              {downloadUrl && <a href={downloadUrl} target="_blank" rel="noopener noreferrer" className="button-secondary min-h-12 w-full px-5 text-sm"><Download size={18} />Baixar {book.fileFormat === "PDF" ? "PDF" : book.fileFormat ?? "arquivo"}</a>}
              <ShareButton title={book.title} />
              <a href={book.sourceUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 py-2 text-xs font-bold text-institutional hover:text-navy">Visitar fonte original<ArrowUpRight size={15} /></a>
            </div>
          </aside>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2"><Link href={`/categorias/${book.category}/`} className="rounded-full bg-blue-soft px-3 py-1.5 text-xs font-extrabold text-institutional hover:bg-sky/20">{categoryName(book.category)}<span lang="ar" dir="rtl" className="arabic ml-2 text-sm">{categoryNameAr(book.category)}</span></Link><span className="rounded-full bg-beige px-3 py-1.5 text-xs font-bold text-slate-600">{bookTypes[book.type]}</span></div>
            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-[-0.04em] text-navy sm:text-4xl xl:text-[42px]">{book.title}</h1>
            {book.titleAr && <p lang="ar" dir="rtl" className="arabic mt-4 text-left text-3xl font-bold leading-relaxed text-institutional">{book.titleAr}</p>}
            {book.author && <div className="mt-4"><p className="flex items-center gap-2 text-lg text-slate-600"><UserRound size={20} className="text-gold" /><span>por <strong className="font-bold text-navy">{book.author}</strong></span></p><p lang="ar" dir="rtl" className="arabic mt-1 text-left text-xl font-bold text-institutional">{book.authorAr}</p></div>}
            <p className="mt-6 max-w-3xl text-base leading-7 text-slate-600">{book.description || `Esta obra em português está disponível gratuitamente na ${book.sourceName}. A Biblioteca Islâmica organiza o acesso e preserva o encaminhamento à fonte original.`}</p>
            <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 xl:grid-cols-3">
              {details.map(({ label, value, icon: Icon, href }) => <div key={label} className="bg-white p-4"><dt className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.09em] text-slate-400"><Icon size={15} className="text-gold" />{label}</dt><dd className="mt-2 text-sm font-bold leading-5 text-navy">{href ? <Link href={href} className="hover:text-institutional">{value}</Link> : value}</dd></div>)}
            </dl>
            {book.subcategories.length > 0 && <div className="mt-5 flex flex-wrap gap-2">{book.subcategories.map((subcategory) => <Link key={subcategory} href={`/livros/?categoria=${book.category}&subcategoria=${subcategory}`} className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-500 hover:border-institutional/30 hover:text-institutional">{category?.subcategories.find((item) => item.slug === subcategory)?.name ?? subcategory.replace(/-/g, " ")}</Link>)}</div>}
            <section className="mt-10 border-t border-slate-200 pt-8"><h2 className="text-xl font-extrabold text-navy">Fonte e direitos autorais</h2><p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">Registro catalogado a partir de <strong>{book.sourceName}</strong>. A autoria, os créditos de tradução e os direitos da obra pertencem aos seus respectivos titulares. O acesso é feito pelo endereço público fornecido pela instituição de origem.</p><a href={book.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 break-all text-sm font-bold text-institutional hover:underline">Consultar o registro original<ArrowUpRight size={16} /></a></section>
          </div>
        </div>
        {related.length > 0 && <section className="mt-14 border-t border-slate-200 pt-10"><h2 className="mb-7 text-2xl font-extrabold tracking-[-0.03em] text-navy">Livros relacionados</h2><div className="book-grid">{related.map((item) => <BookCard key={item.id} book={item} />)}</div></section>}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

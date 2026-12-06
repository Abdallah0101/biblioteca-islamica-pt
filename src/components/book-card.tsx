import { Link } from "@/components/static-link";
import { BookOpen, Download, ExternalLink, UserRound } from "lucide-react";
import type { Book } from "@/lib/types";
import { bookTypes, categoryName } from "@/lib/catalog";
import { BookCover } from "@/components/book-cover";

export function BookCard({ book, layout = "grid", priority = false }: { book: Book; layout?: "grid" | "list"; priority?: boolean }) {
  const canDownload = book.downloadAllowed && book.linkStatus === "valid" && book.pdfUrl;
  if (layout === "list") {
    return (
      <article className="flex gap-5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_3px_16px_rgba(16,27,76,0.04)] transition hover:border-institutional/30 hover:shadow-lg sm:gap-6 sm:p-5">
        <Link href={`/livros/${book.slug}/`} className="block w-24 shrink-0 self-start sm:w-32"><BookCover book={book} priority={priority} /></Link>
        <div className="flex min-w-0 flex-1 flex-col py-1">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-institutional"><span>{categoryName(book.category)}</span><span className="text-slate-300">•</span><span className="text-slate-400">{bookTypes[book.type]}</span></div>
          <h3 className="mt-2 text-lg font-extrabold leading-snug tracking-[-0.02em] text-navy sm:text-xl"><Link href={`/livros/${book.slug}/`} className="hover:text-institutional">{book.title}</Link></h3>
          {book.originalTitle && <p lang="ar" dir="rtl" className="arabic mt-1 text-left text-lg text-slate-500">{book.originalTitle}</p>}
          {book.author && <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500"><UserRound size={15} />{book.author}</p>}
          <div className="mt-auto flex flex-wrap gap-2 pt-4"><BookActions book={book} canDownload={Boolean(canDownload)} /></div>
        </div>
      </article>
    );
  }
  return (
    <article className="book-card group">
      <Link href={`/livros/${book.slug}/`} className="book-cover-link" aria-label={`Ver detalhes de ${book.title}`}>
        <BookCover book={book} priority={priority} />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col pt-4">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-institutional">{categoryName(book.category)}</p>
        <h3 className="mt-1.5 line-clamp-3 min-h-[3.75rem] text-[15px] font-extrabold leading-5 tracking-[-0.015em] text-navy"><Link href={`/livros/${book.slug}/`} className="hover:text-institutional">{book.title}</Link></h3>
        <p className="mt-1.5 line-clamp-1 min-h-5 text-xs text-slate-500">{book.author || "Autor não informado"}</p>
        <div className="mt-3 flex gap-1.5"><BookActions book={book} canDownload={Boolean(canDownload)} compact /></div>
      </div>
    </article>
  );
}

function BookActions({ book, canDownload, compact = false }: { book: Book; canDownload: boolean; compact?: boolean }) {
  return (
    <>
      <Link href={`/livros/${book.slug}/`} className={`button-primary ${compact ? "min-h-9 flex-1 px-2 text-[11px]" : "min-h-10 px-4 text-xs"}`}><BookOpen size={compact ? 14 : 16} />Detalhes</Link>
      {canDownload ? (
        <a href={book.pdfUrl!} target="_blank" rel="noopener noreferrer" className={`button-secondary ${compact ? "min-h-9 px-2.5 text-[11px]" : "min-h-10 px-4 text-xs"}`} aria-label={`Baixar PDF de ${book.title}`}><Download size={compact ? 14 : 16} />PDF</a>
      ) : book.readUrl ? (
        <a href={book.readUrl} target="_blank" rel="noopener noreferrer" className={`button-secondary ${compact ? "min-h-9 px-2.5 text-[11px]" : "min-h-10 px-4 text-xs"}`} aria-label={`Ler ${book.title} na fonte`}><ExternalLink size={compact ? 14 : 16} />Ler</a>
      ) : null}
    </>
  );
}

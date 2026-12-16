import { Link } from "@/components/static-link";
import { BookOpen, Download, ExternalLink, UserRound } from "lucide-react";
import type { Book } from "@/lib/types";
import { bookTypes, categoryName, categoryNameAr } from "@/lib/catalog";
import { BookCover } from "@/components/book-cover";

export function BookCard({ book, layout = "grid", priority = false }: { book: Book; layout?: "grid" | "list"; priority?: boolean }) {
  const downloadUrl = book.downloadAllowed && book.linkStatus === "valid" ? book.pdfUrl ?? book.downloadUrl : null;
  if (layout === "list") {
    return (
      <article className="flex gap-5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_3px_16px_rgba(16,27,76,0.04)] transition hover:border-institutional/30 hover:shadow-lg sm:gap-6 sm:p-5">
        <Link href={`/livros/${book.slug}/`} className="block w-24 shrink-0 self-start sm:w-32"><BookCover book={book} priority={priority} /></Link>
        <div className="flex min-w-0 flex-1 flex-col py-1">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-institutional"><span>{categoryName(book.category)}</span><span lang="ar" dir="rtl" className="arabic text-sm">{categoryNameAr(book.category)}</span><span className="text-slate-300">•</span><span className="text-slate-400">{bookTypes[book.type]}</span></div>
          <h3 className="mt-2 text-lg font-extrabold leading-snug tracking-[-0.02em] text-navy sm:text-xl"><Link href={`/livros/${book.slug}/`} className="hover:text-institutional">{book.title}</Link></h3>
          <p lang="ar" dir="rtl" className="arabic mt-1 text-left text-xl font-bold text-institutional">{book.titleAr}</p>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-600"><UserRound size={15} />{book.author}</p>
          <p lang="ar" dir="rtl" className="arabic mt-1 text-left text-base text-slate-500">{book.authorAr}</p>
          <div className="mt-auto flex flex-wrap gap-2 pt-4"><BookActions book={book} downloadUrl={downloadUrl} /></div>
        </div>
      </article>
    );
  }
  return (
    <article className="book-card group">
      <Link href={`/livros/${book.slug}/`} className="book-cover-link" aria-label={`Ver detalhes de ${book.title}`}><BookCover book={book} priority={priority} /></Link>
      <div className="flex min-w-0 flex-1 flex-col pt-4">
        <div className="flex items-center justify-between gap-2 text-institutional"><p className="text-[10px] font-extrabold uppercase tracking-[0.12em]">{categoryName(book.category)}</p><p lang="ar" dir="rtl" className="arabic text-sm font-bold">{categoryNameAr(book.category)}</p></div>
        <h3 className="mt-1.5 line-clamp-3 text-[15px] font-extrabold leading-5 tracking-[-0.015em] text-navy"><Link href={`/livros/${book.slug}/`} className="hover:text-institutional">{book.title}</Link></h3>
        <p lang="ar" dir="rtl" className="arabic mt-2 line-clamp-2 min-h-[2.8rem] text-left text-[18px] font-bold leading-[1.45] text-institutional">{book.titleAr}</p>
        <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-600">{book.author}</p>
        <p lang="ar" dir="rtl" className="arabic mt-1 line-clamp-1 text-left text-sm leading-6 text-slate-500">{book.authorAr}</p>
        <div className="mt-auto flex flex-col gap-1.5 pt-3 sm:flex-row"><BookActions book={book} downloadUrl={downloadUrl} compact /></div>
      </div>
    </article>
  );
}

function BookActions({ book, downloadUrl, compact = false }: { book: Book; downloadUrl: string | null; compact?: boolean }) {
  return (
    <>
      <Link href={`/livros/${book.slug}/`} className={`button-primary ${compact ? "min-h-9 flex-1 px-2 text-[11px]" : "min-h-10 px-4 text-xs"}`}><BookOpen size={compact ? 14 : 16} />Detalhes</Link>
      {downloadUrl ? (
        <a href={downloadUrl} target="_blank" rel="noopener noreferrer" className={`button-secondary ${compact ? "min-h-9 px-2.5 text-[11px]" : "min-h-10 px-4 text-xs"}`} aria-label={`Baixar ${book.fileFormat ?? "arquivo"} de ${book.title}`}><Download size={compact ? 14 : 16} />{book.fileFormat ?? "Download"}</a>
      ) : book.readUrl ? (
        <a href={book.readUrl} target="_blank" rel="noopener noreferrer" className={`button-secondary ${compact ? "min-h-9 px-2.5 text-[11px]" : "min-h-10 px-4 text-xs"}`} aria-label={`Ler ${book.title} na fonte`}><ExternalLink size={compact ? 14 : 16} />Ler</a>
      ) : null}
    </>
  );
}

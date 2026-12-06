import type { Metadata } from "next";
import { Link } from "@/components/static-link";
import { BookOpen, UserRound } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { authors } from "@/lib/catalog";

export const metadata: Metadata = { title: "Autores e tradutores", description: "Conheça os autores das obras islâmicas disponíveis em português e explore seus livros.", alternates: { canonical: "/autores/" } };

export default function AuthorsPage() {
  return (
    <>
      <PageHero eyebrow="Autoria e conhecimento" title="Autores" arabic="المؤلفون" description="Explore as obras por autor. Somente nomes confirmados nas obras e nas fontes consultadas são apresentados." />
      <div className="site-container section-padding">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {authors.map((author) => <Link key={author.slug} href={`/autores/${author.slug}/`} className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-institutional/30 hover:shadow-lg"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-soft text-institutional"><UserRound size={25} strokeWidth={1.6} /></span><h2 className="mt-4 text-lg font-extrabold leading-6 text-navy group-hover:text-institutional">{author.name}</h2><p lang="ar" dir="rtl" className="arabic mt-2 text-left text-xl font-bold leading-relaxed text-institutional">{author.nameAr}</p><p className="mt-auto flex items-center gap-2 pt-4 text-xs font-semibold text-slate-500"><BookOpen size={14} className="text-gold" />{author.bookIds.length} {author.bookIds.length === 1 ? "obra no acervo" : "obras no acervo"}</p></Link>)}
        </div>
      </div>
    </>
  );
}

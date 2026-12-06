import { Link } from "@/components/static-link";
import { ArrowRight, BookOpen, LibraryBig } from "lucide-react";
import { SearchBar } from "@/components/search-bar";
import { asset, siteConfig } from "@/lib/site";

export function Hero({ bookCount }: { bookCount: number }) {
  return (
    <section className="hero-section relative isolate overflow-hidden border-b border-gold/20">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset("/hero-library.webp")} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-center max-lg:object-left" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(248,244,236,.08)_0%,rgba(255,255,255,.8)_30%,rgba(255,255,255,.96)_55%,rgba(248,244,236,.35)_100%)] max-lg:bg-[linear-gradient(90deg,rgba(255,255,255,.32)_0%,rgba(255,255,255,.75)_52%,rgba(255,255,255,.94)_100%)]" />
      <div className="site-container flex min-h-[530px] items-center py-10 lg:py-12">
        <div className="mx-auto max-w-3xl text-center lg:mx-0">
          <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.24em] text-institutional">Conhecimento que ilumina caminhos</p>
          <h1>
            <span lang="ar" dir="rtl" className="arabic block text-[38px] font-bold leading-[1.35] tracking-tight text-navy sm:text-[48px]">{siteConfig.nameAr}</span>
            <span className="mt-1 block text-[29px] font-extrabold leading-tight tracking-[-0.045em] text-navy sm:text-[38px]">{siteConfig.name}</span>
          </h1>
          <div className="my-4 flex items-center justify-center gap-3 text-gold" aria-hidden="true"><span className="h-px w-20 bg-gold/70" /><span className="text-xl">✦</span><span className="h-px w-20 bg-gold/70" /></div>
          <p className="mx-auto max-w-2xl text-[15px] leading-6 text-slate-600 sm:text-[17px]">{siteConfig.description}</p>
          <div className="mx-auto mt-4 flex w-fit flex-wrap items-center justify-center gap-x-5 gap-y-1 rounded-2xl border border-gold/25 bg-white/70 px-5 py-2.5 text-navy shadow-sm backdrop-blur-sm">
            <span className="inline-flex items-center gap-2 text-sm font-extrabold"><LibraryBig size={19} className="text-gold" />{bookCount} livros disponíveis</span>
            <span lang="ar" dir="rtl" className="arabic text-lg font-bold">{bookCount.toLocaleString("ar-SA")} كتابًا متاحًا</span>
          </div>
          <div className="mt-5"><SearchBar /></div>
          <Link href="/livros/" className="button-primary mx-auto mt-5 min-h-12 px-6 text-sm"><BookOpen size={19} />Explorar Biblioteca<ArrowRight size={18} /></Link>
        </div>
      </div>
    </section>
  );
}

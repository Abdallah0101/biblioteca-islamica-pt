import { Link } from "@/components/static-link";
import { ArrowRight, BookOpen } from "lucide-react";
import { SearchBar } from "@/components/search-bar";
import { WamyLogo } from "@/components/wamy-logo";
import { asset } from "@/lib/site";

export function Hero() {
  return (
    <section className="hero-section relative isolate overflow-hidden border-b border-gold/20">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset("/hero-library.svg")} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(248,244,236,.08)_0%,rgba(255,255,255,.8)_30%,rgba(255,255,255,.96)_55%,rgba(248,244,236,.35)_100%)] max-lg:bg-white/75" />
      <div className="site-container grid min-h-[490px] items-center gap-8 py-10 lg:grid-cols-[1fr_210px] lg:gap-10 lg:py-12">
        <div className="mx-auto max-w-3xl text-center lg:mx-0">
          <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.24em] text-institutional">Conhecimento que ilumina caminhos</p>
          <h1>
            <span lang="ar" dir="rtl" className="arabic block text-[38px] font-bold leading-[1.35] tracking-tight text-navy sm:text-[48px]">المكتبة الإسلامية البرتغالية</span>
            <span className="mt-1 block text-[29px] font-extrabold leading-tight tracking-[-0.045em] text-navy sm:text-[38px]">Biblioteca Islâmica em Português</span>
          </h1>
          <div className="my-4 flex items-center justify-center gap-3 text-gold" aria-hidden="true"><span className="h-px w-20 bg-gold/70" /><span className="text-xl">✦</span><span className="h-px w-20 bg-gold/70" /></div>
          <p className="mx-auto max-w-2xl text-[15px] leading-6 text-slate-600 sm:text-[17px]">Livros islâmicos em português, reunidos em um só lugar, para facilitar o seu acesso ao conhecimento autêntico do Islã.</p>
          <div className="mt-6"><SearchBar /></div>
          <Link href="/livros/" className="button-primary mx-auto mt-5 min-h-12 px-6 text-sm"> <BookOpen size={19} />Explorar Biblioteca<ArrowRight size={18} /></Link>
        </div>
        <aside className="flex items-center justify-center gap-5 rounded-2xl border border-white/70 bg-white/80 p-4 text-center shadow-[0_8px_28px_rgba(16,27,76,.06)] backdrop-blur-md lg:min-h-[280px] lg:flex-col lg:border-l lg:border-gold/40 lg:p-5" aria-label="Patrocínio institucional">
          <p className="max-w-[130px] text-[13px] font-bold leading-5 text-navy lg:max-w-none">Um projeto sob o patrocínio da</p>
          <a href="https://wamybr.org/pt/about" target="_blank" rel="noopener noreferrer" className="rounded-2xl bg-white/90 p-2 shadow-[0_8px_25px_rgba(16,27,76,0.08)] transition hover:-translate-y-1" aria-label="WAMY Brasil — site oficial"><WamyLogo className="h-[118px] w-[176px]" /></a>
        </aside>
      </div>
    </section>
  );
}

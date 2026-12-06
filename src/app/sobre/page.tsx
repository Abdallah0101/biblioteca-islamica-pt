import type { Metadata } from "next";
import { Link } from "@/components/static-link";
import { ShieldCheck, Target } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { WamyLogo } from "@/components/wamy-logo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = { title: "Sobre a biblioteca", description: "Conheça a missão, os critérios de organização e o patrocínio da Biblioteca Islâmica em Português.", alternates: { canonical: "/sobre/" } };

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Uma iniciativa educacional" title="Sobre a Biblioteca" arabic="عن المكتبة" description="Conhecimento islâmico organizado, acessível e preservado com suas fontes." />
      <div className="site-container section-padding">
        <div className="grid gap-10 lg:grid-cols-[1fr_340px] xl:gap-16">
          <div className="prose-institutional">
            <h2>Biblioteca Islâmica em Português</h2>
            <p>A Biblioteca Islâmica em Português é uma iniciativa dedicada a facilitar o acesso ao conhecimento islâmico, reunindo em um único ambiente digital livros, traduções e obras educacionais disponíveis em língua portuguesa.</p>
            <p>Nosso objetivo é tornar o conhecimento mais acessível aos muçulmanos, estudantes, pesquisadores e a todas as pessoas interessadas em conhecer o Islã.</p>
            <p>Por meio de um acervo organizado por categorias, autores e assuntos, buscamos facilitar a pesquisa, o estudo e a leitura de obras islâmicas.</p>
            <h2>Nossa missão</h2>
            <p>Facilitar o acesso a livros islâmicos em português, reunindo obras confiáveis e de qualidade em um só lugar, para o estudo, a aprendizagem e a prática do Islã.</p>
            <h2>Critérios de organização</h2>
            <ul><li>Classificação por áreas do conhecimento islâmico, com atenção às necessidades de leitores iniciantes e estudantes.</li><li>Preservação de diferentes traduções, volumes e edições quando forem obras distintas.</li><li>Distinção entre livros, resumos, artigos, folhetos e pesquisas acadêmicas.</li><li>Nenhum título, autor, capa ou endereço de arquivo é inventado para completar o catálogo.</li></ul>
            <h2>Fontes e direitos autorais</h2>
            <p>Cada registro mantém o nome da instituição de origem e um link para a página ou arquivo publicado por ela. A plataforma funciona como organizadora e facilitadora de acesso. Os direitos das obras permanecem com seus autores, tradutores e editoras.</p>
            <h2>Como contribuir</h2>
            <p>Você pode sugerir uma obra disponível em português, comunicar um link quebrado ou solicitar a correção de informações bibliográficas.</p>
            <Link href="/contato/" className="button-primary mt-2 min-h-12 px-6 text-sm">Contribuir com a biblioteca</Link>
          </div>
          <aside className="space-y-5">
            <div className="rounded-2xl border border-gold/20 bg-beige p-6 text-center"><p className="text-xs font-extrabold uppercase tracking-[0.14em] text-gold">Patrocínio institucional</p><p className="mt-4 text-sm font-bold text-navy">Um projeto sob o patrocínio da</p><a href="https://wamybr.org/pt/about" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block rounded-2xl bg-white p-4 shadow-sm"><WamyLogo className="h-[140px] w-[220px]" /></a><p className="mt-4 text-sm leading-6 text-slate-600">WAMY Brasil — Assembleia Mundial da Juventude Islâmica.</p><p lang="ar" dir="rtl" className="arabic mt-3 text-lg font-bold leading-relaxed text-institutional">{siteConfig.sponsorshipAr}</p></div>
            <div className="rounded-2xl border border-slate-200 p-5"><div className="flex gap-3"><Target className="shrink-0 text-gold" /><p className="text-sm leading-6 text-slate-600">Acesso gratuito, sem cadastro, anúncios ou barreiras para leitura.</p></div></div>
            <div className="rounded-2xl border border-slate-200 p-5"><div className="flex gap-3"><ShieldCheck className="shrink-0 text-gold" /><p className="text-sm leading-6 text-slate-600">Gerenciamento e supervisão editorial: <strong className="text-navy">{siteConfig.manager}</strong>.</p></div></div>
          </aside>
        </div>
      </div>
    </>
  );
}

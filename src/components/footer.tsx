import { Link } from "@/components/static-link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { LibraryLogo } from "@/components/library-logo";
import { WamyLogo } from "@/components/wamy-logo";
import { asset, siteConfig } from "@/lib/site";

const navigation = [
  { label: "Início", labelAr: "الرئيسية", href: "/" }, { label: "Livros", labelAr: "الكتب", href: "/livros/" },
  { label: "Categorias", labelAr: "الأقسام", href: "/categorias/" }, { label: "Autores", labelAr: "المؤلفون", href: "/autores/" },
  { label: "Sobre", labelAr: "عن المكتبة", href: "/sobre/" }, { label: "Contato", labelAr: "تواصل معنا", href: "/contato/" },
];
const information = [
  ["Direitos autorais", "/direitos-autorais/"], ["Política de privacidade", "/privacidade/"],
  ["Termos de utilização", "/termos/"], ["Sugerir um livro", "/contato/?assunto=sugestao"],
  ["Informar link quebrado", "/contato/?assunto=link"],
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      <div className="footer-pattern absolute inset-0 opacity-30" style={{ backgroundImage: `url("${asset("/geometric-pattern.svg")}")` }} />
      <div className="site-container relative py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-[1.35fr_.9fr_1fr_1fr] xl:gap-12">
          <div>
            <Link href="/" className="inline-flex rounded-lg"><LibraryLogo inverted /></Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-blue-100/75">Uma biblioteca digital gratuita dedicada a organizar e facilitar o acesso a obras islâmicas em língua portuguesa.</p>
            <p lang="ar" dir="rtl" className="arabic mt-3 max-w-sm text-left text-base leading-7 text-blue-100/65">مكتبة رقمية مجانية لتنظيم الكتب الإسلامية باللغة البرتغالية وتسهيل الوصول إليها.</p>
            <Link href="/livros/" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-gold-light hover:text-white">Explorar o acervo <ArrowUpRight size={16} /></Link>
          </div>
          <div>
            <h2 className="footer-title">Navegação <span lang="ar" dir="rtl" className="arabic float-left text-base">التنقل</span></h2>
            <ul className="mt-5 space-y-3">{navigation.map(({ label, labelAr, href }) => <li key={href}><Link className="footer-link inline-flex items-center gap-2" href={href}><span>{label}</span><span lang="ar" dir="rtl" className="arabic text-base text-blue-100/55">{labelAr}</span></Link></li>)}</ul>
          </div>
          <div>
            <h2 className="footer-title">Informações</h2>
            <ul className="mt-5 space-y-3">{information.map(([label, href]) => <li key={href}><Link className="footer-link" href={href}>{label}</Link></li>)}</ul>
          </div>
          <div>
            <h2 className="footer-title">Patrocínio institucional</h2>
            <p className="mt-5 text-sm text-blue-100/75">Um projeto sob o patrocínio da</p>
            <p lang="ar" dir="rtl" className="arabic mt-2 text-left text-base font-bold text-gold-light">{siteConfig.sponsorshipAr}</p>
            <a href="https://wamybr.org/pt/about" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex rounded-2xl bg-white/95 p-3 transition-transform hover:-translate-y-0.5" aria-label="Conhecer a WAMY Brasil"><WamyLogo className="h-[104px] w-[174px]" /></a>
          </div>
        </div>
        <div className="mt-10 border-t border-white/12 pt-6">
          <div className="flex flex-col gap-4 text-xs leading-5 text-blue-100/65 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} Biblioteca Islâmica em Português. Conteúdo próprio da plataforma.</p><p className="inline-flex items-center gap-2"><BookOpen size={15} className="text-gold-light" /> Gerenciamento e supervisão: <strong className="font-semibold text-white">{siteConfig.manager}</strong></p></div>
          <p className="mt-3 max-w-4xl text-xs leading-5 text-blue-100/55">Os direitos das obras disponibilizadas pertencem aos seus respectivos autores, tradutores e editoras.</p>
        </div>
      </div>
    </footer>
  );
}

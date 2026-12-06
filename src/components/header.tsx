"use client";

import { Link } from "@/components/static-link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BookOpen, Home, Info, Layers3, Mail, Menu, UsersRound, X } from "lucide-react";
import { LibraryLogo } from "@/components/library-logo";

const navigation = [
  { href: "/", label: "Início", labelAr: "الرئيسية", icon: Home },
  { href: "/livros/", label: "Livros", labelAr: "الكتب", icon: BookOpen },
  { href: "/categorias/", label: "Categorias", labelAr: "الأقسام", icon: Layers3 },
  { href: "/autores/", label: "Autores", labelAr: "المؤلفون", icon: UsersRound },
  { href: "/sobre/", label: "Sobre", labelAr: "عن المكتبة", icon: Info },
  { href: "/contato/", label: "Contato", labelAr: "تواصل معنا", icon: Mail },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <header className="site-header sticky top-0 z-50 border-b border-navy/8 bg-white/95 shadow-[0_2px_16px_rgba(16,27,76,0.04)] backdrop-blur-xl">
      <div className="site-container flex h-[88px] items-center justify-between gap-4">
        <Link href="/" aria-label="Biblioteca Islâmica — Início" className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky"><LibraryLogo /></Link>
        <div className="mx-1 hidden h-9 w-px bg-gold/35 min-[1200px]:block" />
        <nav aria-label="Navegação principal" className="hidden items-center gap-0.5 min-[1120px]:flex">
          {navigation.map(({ href, label, labelAr, icon: Icon }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, ""));
            return (
              <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined} className={`inline-flex items-center gap-2 rounded-xl px-2.5 py-2 transition-colors ${active ? "bg-navy text-white shadow-sm" : "text-navy hover:bg-blue-soft hover:text-institutional"}`}>
                <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                <span className="text-center leading-tight"><span className="block text-[13px] font-bold">{label}</span><span lang="ar" dir="rtl" className="arabic mt-0.5 block text-[12px] font-semibold">{labelAr}</span></span>
              </Link>
            );
          })}
        </nav>
        <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Fechar menu" : "Abrir menu"} className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-white min-[1120px]:hidden">
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      {open && (
        <div className="fixed inset-x-0 top-[88px] h-[calc(100dvh-88px)] z-40 overflow-y-auto bg-navy/25 backdrop-blur-sm min-[1120px]:hidden" onClick={() => setOpen(false)}>
          <nav id="mobile-menu" aria-label="Navegação móvel" className="ml-auto h-full w-[min(88vw,380px)] overflow-y-auto bg-white p-5 shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <p className="mb-4 px-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Navegação <span lang="ar" dir="rtl" className="arabic float-right text-sm">التنقل</span></p>
            <div className="space-y-1.5">
              {navigation.map(({ href, label, labelAr, icon: Icon }) => {
                const active = href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, ""));
                return (
                  <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined} className={`flex items-center gap-3 rounded-xl px-4 py-3.5 ${active ? "bg-navy text-white" : "text-navy hover:bg-blue-soft"}`}>
                    <Icon size={20} strokeWidth={1.8} /><span className="flex flex-1 items-center justify-between gap-3"><strong>{label}</strong><span lang="ar" dir="rtl" className="arabic text-lg font-bold">{labelAr}</span></span>
                  </Link>
                );
              })}
            </div>
            <div className="mt-7 rounded-2xl bg-beige p-5 text-sm leading-6 text-slate-600">Conhecimento islâmico em português, gratuito e acessível a todos.<p lang="ar" dir="rtl" className="arabic mt-2 text-base">معرفة إسلامية باللغة البرتغالية، مجانية ومتاحة للجميع.</p></div>
          </nav>
        </div>
      )}
    </header>
  );
}

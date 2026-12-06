import type { ReactNode } from "react";
import { asset } from "@/lib/site";

export function PageHero({ eyebrow, title, arabic, description, children }: { eyebrow: string; title: string; arabic?: string; description: string; children?: ReactNode }) {
  return (
    <section className="page-hero border-b border-slate-200/70" style={{ backgroundImage: `linear-gradient(100deg, rgba(248,244,236,.96), rgba(232,242,250,.85)), url("${asset("/geometric-pattern.svg")}")` }}>
      <div className="site-container py-10 sm:py-14">
        <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-gold">{eyebrow}</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <h1 className="text-3xl font-extrabold tracking-[-0.04em] text-navy sm:text-5xl">{title}</h1>
          {arabic && <span lang="ar" dir="rtl" className="arabic text-2xl font-bold text-institutional sm:text-3xl">{arabic}</span>}
        </div>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">{description}</p>
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}

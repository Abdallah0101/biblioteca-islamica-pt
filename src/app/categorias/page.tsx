import type { Metadata } from "next";
import { CategoryCard } from "@/components/category-card";
import { PageHero } from "@/components/page-hero";
import { categories } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Categorias de livros islâmicos",
  description: "Explore o acervo por Alcorão, Hadith, Aqidah, Fiqh, Sirah, história, família e outras áreas do conhecimento islâmico.",
  alternates: { canonical: "/categorias/" },
};

export default function CategoriesPage() {
  return (
    <>
      <PageHero eyebrow="Organização do conhecimento" title="Categorias" arabic="أقسام المكتبة" description="Encontre obras por área do conhecimento, dos primeiros passos no Islã aos estudos especializados." />
      <div className="site-container section-padding">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{categories.map((category) => <CategoryCard key={category.slug} category={category} detailed />)}</div>
      </div>
    </>
  );
}

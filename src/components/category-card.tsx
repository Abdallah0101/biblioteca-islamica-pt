import { Link } from "@/components/static-link";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@/lib/types";
import { booksInCategory } from "@/lib/catalog";
import { CategoryIcon } from "@/components/category-icon";

export function CategoryCard({ category, detailed = false }: { category: Category; detailed?: boolean }) {
  const count = booksInCategory(category.slug).length;
  return (
    <Link href={`/categorias/${category.slug}/`} className={`category-card category-${category.color} group ${detailed ? "min-h-[210px]" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <span className="category-icon"><CategoryIcon name={category.icon} size={detailed ? 30 : 27} /></span>
        <ArrowUpRight size={18} className="text-current opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-70" />
      </div>
      <div className="mt-4">
        <h3 className="text-[17px] font-extrabold tracking-[-0.025em]">{category.shortName}</h3>
        <p lang="ar" dir="rtl" className="arabic mt-1 text-left text-[15px] font-semibold opacity-75">{category.nameAr}</p>
        <p className="mt-2 text-xs leading-5 opacity-75">{category.description}</p>
        <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.09em] opacity-60">{count} {count === 1 ? "obra" : "obras"}</p>
      </div>
    </Link>
  );
}

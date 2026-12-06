import { Link } from "@/components/static-link";
import { ArrowRight, BookOpen, Layers3, LibraryBig } from "lucide-react";

const icons = { books: BookOpen, categories: Layers3, library: LibraryBig };

export function SectionHeader({ title, arabic, description, href, linkLabel, icon = "books" }: { title: string; arabic?: string; description?: string; href?: string; linkLabel?: string; icon?: keyof typeof icons }) {
  const Icon = icons[icon];
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div className="flex items-center gap-3">
        <span className="text-institutional"><Icon size={29} strokeWidth={1.65} aria-hidden="true" /></span>
        <div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1"><h2 className="text-2xl font-extrabold tracking-[-0.035em] text-navy sm:text-[28px]">{title}</h2>{arabic && <span lang="ar" dir="rtl" className="arabic text-2xl font-bold text-institutional">{arabic}</span>}</div>
          {description && <p className="mt-1 text-sm text-slate-500 sm:text-base">{description}</p>}
        </div>
      </div>
      {href && linkLabel && <Link href={href} className="group inline-flex items-center gap-2 text-sm font-bold text-institutional hover:text-navy">{linkLabel}<ArrowRight size={17} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></Link>}
    </div>
  );
}

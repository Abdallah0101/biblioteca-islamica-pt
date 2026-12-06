import { Hero } from "@/components/hero";
import { MissionSection } from "@/components/mission-section";
import { SectionHeader } from "@/components/section-header";
import { CategoryCard } from "@/components/category-card";
import { BookCard } from "@/components/book-card";
import { books, booksInCategory, categories, primaryCategorySlugs } from "@/lib/catalog";

export default function Home() {
  const populatedCategories = categories.filter((category) => booksInCategory(category.slug).length > 0);
  const primaryCategories = primaryCategorySlugs.map((slug) => populatedCategories.find((category) => category.slug === slug)).filter((category) => category !== undefined);
  const displayedCategories = [...primaryCategories, ...populatedCategories.filter((category) => !primaryCategorySlugs.includes(category.slug))].slice(0, 7);
  return (
    <>
      <Hero bookCount={books.length} />
      <MissionSection />
      <div>
        <section className="site-container section-padding pb-4">
          <SectionHeader title="Categorias" arabic="أقسام المكتبة" href="/categorias/" linkLabel="Ver todas as categorias" icon="categories" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7">{displayedCategories.map((category) => <CategoryCard key={category.slug} category={category} />)}</div>
        </section>
        <section className="site-container section-padding">
          <SectionHeader title="Biblioteca" arabic="المكتبة" description="Explore nosso acervo completo de livros islâmicos em português." href="/livros/" linkLabel="Ver todos os livros" icon="library" />
          <div className="book-grid">{books.slice(0, 10).map((book) => <BookCard key={book.id} book={book} />)}</div>
          <div className="mt-10 text-center"><a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/livros/`} className="button-primary min-h-12 px-6 text-sm">Ver os {books.length} livros do acervo</a></div>
        </section>
      </div>
    </>
  );
}

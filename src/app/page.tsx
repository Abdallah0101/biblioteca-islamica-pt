import { Hero } from "@/components/hero";
import { MissionSection } from "@/components/mission-section";
import { SectionHeader } from "@/components/section-header";
import { FeaturedBooks } from "@/components/featured-books";
import { CategoryCard } from "@/components/category-card";
import { BookCard } from "@/components/book-card";
import { books, categories, primaryCategorySlugs } from "@/lib/catalog";

export default function Home() {
  const featured = books.filter((book) => book.featured).sort((a, b) => a.priority - b.priority);
  const primaryCategories = primaryCategorySlugs.map((slug) => categories.find((category) => category.slug === slug)!).filter(Boolean);
  return (
    <>
      <Hero />
      <MissionSection />
      <div>
        <section className="site-container section-padding pb-4">
          <SectionHeader title="Livros em Destaque" href="/livros/?ordem=relevancia" linkLabel="Ver todos os destaques" icon="books" />
          <FeaturedBooks books={featured} />
        </section>
        <section className="site-container section-padding pb-4">
          <SectionHeader title="Categorias" href="/categorias/" linkLabel="Ver todas as categorias" icon="categories" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7">
            {primaryCategories.map((category) => <CategoryCard key={category.slug} category={category} />)}
          </div>
        </section>
        <section className="site-container section-padding">
          <SectionHeader title="Biblioteca" description="Explore nosso acervo completo de livros islâmicos em português." href="/livros/" linkLabel="Ver todos os livros" icon="library" />
          <div className="book-grid">
            {books.filter((book) => book.linkStatus === "valid").slice(0, 8).map((book) => <BookCard key={book.id} book={book} />)}
          </div>
        </section>
      </div>
    </>
  );
}

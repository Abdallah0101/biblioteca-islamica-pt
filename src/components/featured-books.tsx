import { Link } from "@/components/static-link";
import type { Book } from "@/lib/types";
import { BookCover } from "@/components/book-cover";

export function FeaturedBooks({ books }: { books: Book[] }) {
  return (
    <div className="featured-shelf grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7">
      {books.slice(0, 7).map((book, index) => (
        <Link key={book.id} href={`/livros/${book.slug}/`} className="featured-book group">
          <BookCover book={book} priority={index < 4} />
          <h3 className="mt-3 line-clamp-2 text-center text-[13px] font-bold leading-5 text-navy transition group-hover:text-institutional">{book.title}</h3>
          <span className="mt-1 block text-center text-[10px] font-bold uppercase tracking-[0.12em] text-gold">Obra em destaque</span>
        </Link>
      ))}
    </div>
  );
}

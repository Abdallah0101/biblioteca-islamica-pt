export type BookType =
  | "book"
  | "volume"
  | "summary"
  | "article"
  | "booklet"
  | "academic";

export type LinkStatus = "valid" | "broken" | "unchecked";
export type ReadingLevel = "Iniciante" | "Intermediário" | "Avançado";

export interface Book {
  id: string;
  slug: string;
  title: string;
  titleAr?: string;
  originalTitle: string | null;
  subtitle: string | null;
  author: string | null;
  authorAr?: string;
  translator: string | null;
  translatorAr?: string;
  publisher: string | null;
  publicationYear: number | null;
  description: string | null;
  category: string;
  subcategories: string[];
  tags: string[];
  language: "pt";
  pageCount: number | null;
  coverUrl: string | null;
  pdfUrl: string | null;
  readUrl: string | null;
  downloadUrl: string | null;
  sourceUrl: string;
  sourceName: string;
  license: "unknown" | string;
  downloadAllowed: boolean;
  featured: boolean;
  priority: number;
  readingLevel: ReadingLevel;
  type: BookType;
  fileFormat: "PDF" | "HTML" | "DOC" | "DOCX" | null;
  fileSize: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  linkStatus: LinkStatus;
  reviewStatus: "pending" | "reviewed";
}

export interface Subcategory {
  slug: string;
  name: string;
  nameAr?: string;
}

export interface Category {
  slug: string;
  name: string;
  shortName: string;
  nameAr: string;
  description: string;
  icon: string;
  color: string;
  subcategories: Subcategory[];
}

export interface Author {
  slug: string;
  name: string;
  nameAr: string;
  bookIds: string[];
  roles: Array<"author" | "translator">;
  saudi: boolean;
}

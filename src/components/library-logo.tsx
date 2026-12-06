import { asset } from "@/lib/site";

export function LibraryLogo({ compact = false, inverted = false }: { compact?: boolean; inverted?: boolean }) {
  return (
    <span className="library-logo inline-flex min-w-0 items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset("/library-logo.png")} alt="" width="826" height="720" className="library-mark h-12 w-14 shrink-0 object-contain sm:h-14 sm:w-16" />
      <span className="min-w-0 leading-none">
        <span lang="ar" dir="rtl" className={`library-title-ar arabic block text-[17px] font-bold sm:text-[20px] ${inverted ? "text-white" : "text-navy"}`}>
          المكتبة الإسلامية البرتغالية
        </span>
        {!compact && (
          <span className={`library-title-pt mt-1.5 block text-[13px] font-extrabold tracking-[-0.02em] sm:text-[16px] ${inverted ? "text-white" : "text-navy"}`}>
            Biblioteca Islâmica em Português
          </span>
        )}
      </span>
    </span>
  );
}

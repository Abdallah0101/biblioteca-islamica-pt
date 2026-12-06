"use client";

import Image from "next/image";
import { useState } from "react";
import { BookOpen } from "lucide-react";
import type { Book } from "@/lib/types";
import { asset } from "@/lib/site";

const tones: Record<string, string> = {
  alcorao: "from-[#123E35] to-[#071F1B]",
  hadith: "from-[#705238] to-[#32251E]",
  aqidah: "from-[#173A69] to-[#0B1735]",
  fiqh: "from-[#806437] to-[#3E3020]",
  sirah: "from-[#176368] to-[#0B3439]",
  historia: "from-[#8B5039] to-[#41251E]",
  infantil: "from-[#3A91B9] to-[#155273]",
};

export function BookCover({ book, priority = false, className = "" }: { book: Book; priority?: boolean; className?: string }) {
  const [failed, setFailed] = useState(false);
  const showFallback = !book.coverUrl || failed;
  const coverUrl = book.coverUrl?.startsWith("/") ? asset(book.coverUrl) : book.coverUrl;
  return (
    <div className={`relative aspect-[2/3] overflow-hidden rounded-[7px] bg-slate-100 ${className}`}>
      {showFallback ? (
        <div className={`flex h-full flex-col items-center justify-between bg-gradient-to-br p-[8%] text-center text-white ${tones[book.category] ?? "from-[#173A69] to-[#0B1735]"}`}>
          <div className="h-px w-3/5 bg-gold-light/70" />
          <BookOpen size="17%" strokeWidth={1.1} className="text-gold-light" />
          <div>
            <p className="font-serif text-[clamp(12px,1.25vw,18px)] font-bold leading-snug">{book.title}</p>
            <p lang="ar" dir="rtl" className="arabic mt-3 text-[clamp(13px,1.35vw,20px)] font-bold leading-relaxed text-gold-light">{book.titleAr}</p>
          </div>
          <div className="space-y-1.5"><div className="mx-auto h-px w-10 bg-gold-light/70" /><span className="block text-[8px] uppercase tracking-[0.18em] text-white/65">Biblioteca Islâmica</span></div>
        </div>
      ) : (
        <Image
          src={coverUrl!}
          alt={`Capa de ${book.title}`}
          fill
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 220px"
          className="bg-white object-contain"
          loading={priority ? "eager" : "lazy"}
          priority={priority}
          unoptimized
          onError={() => setFailed(true)}
        />
      )}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-black/10" />
    </div>
  );
}

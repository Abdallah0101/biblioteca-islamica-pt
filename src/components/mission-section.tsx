import { Target } from "lucide-react";
import { asset } from "@/lib/site";

export function MissionSection() {
  return (
    <section className="mission-section border-b border-gold/15" style={{ backgroundImage: `url("${asset("/geometric-pattern.svg")}")` }}>
      <div className="site-container flex flex-col items-start gap-4 py-5 sm:flex-row sm:items-center sm:gap-7">
        <div className="flex shrink-0 items-center gap-3">
          <Target size={32} strokeWidth={1.6} className="text-gold" />
          <h2 className="text-xl font-extrabold tracking-[-0.03em] text-navy">Nossa Missão</h2>
        </div>
        <div className="hidden h-10 w-px bg-gold/50 sm:block" />
        <p className="max-w-5xl text-sm leading-6 text-slate-600 sm:text-[15px]">Facilitar o acesso a livros islâmicos em português, reunindo obras confiáveis e de qualidade em um só lugar, para o estudo, a aprendizagem e a prática do Islã.</p>
      </div>
    </section>
  );
}

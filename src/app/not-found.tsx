import { Link } from "@/components/static-link";
import { ArrowLeft, BookOpen } from "lucide-react";

export default function NotFound() {
  return <div className="site-container flex min-h-[55vh] flex-col items-center justify-center py-16 text-center"><BookOpen size={48} strokeWidth={1.3} className="text-gold" /><p className="mt-6 text-xs font-extrabold uppercase tracking-[0.18em] text-institutional">Erro 404</p><h1 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">Página não encontrada</h1><p className="mt-4 max-w-md text-slate-500">O endereço pode ter sido alterado ou a obra ainda não faz parte do acervo verificado.</p><Link href="/livros/" className="button-primary mt-7 min-h-12 px-6 text-sm"><ArrowLeft size={17} />Voltar à biblioteca</Link></div>;
}

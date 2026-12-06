import type { Metadata } from "next";
import { ArrowUpRight, BookPlus, FileWarning, Link2Off, MailCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = { title: "Contato e colaboração", description: "Sugira livros, informe links quebrados ou solicite correções bibliográficas.", alternates: { canonical: "/contato/" } };

const options = [
  { title: "Sugerir um livro", description: "Indique uma obra em português e informe sua fonte oficial ou página de publicação.", icon: BookPlus, template: "sugestao-de-livro.yml", label: "Sugerir obra" },
  { title: "Informar link quebrado", description: "Avise qual endereço não funciona para que a equipe possa revisar o registro.", icon: Link2Off, template: "link-quebrado.yml", label: "Informar problema" },
  { title: "Corrigir informações", description: "Comunique erros de título, autoria, tradução, categoria ou outros dados bibliográficos.", icon: FileWarning, template: "correcao-bibliografica.yml", label: "Solicitar correção" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Colabore com o acervo" title="Contato" arabic="تواصل معنا" description="Ajude a manter a biblioteca útil, organizada e atualizada. Escolha abaixo o tipo de colaboração." />
      <div className="site-container section-padding">
        <div className="grid gap-5 lg:grid-cols-3">
          {options.map(({ title, description, icon: Icon, template, label }) => <section key={template} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_4px_18px_rgba(16,27,76,.04)]"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-soft text-institutional"><Icon size={25} strokeWidth={1.6} /></span><h2 className="mt-5 text-xl font-extrabold text-navy">{title}</h2><p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{description}</p><a href={`${siteConfig.repository}/issues/new?template=${template}`} target="_blank" rel="noopener noreferrer" className="button-primary mt-6 min-h-11 px-4 text-sm">{label}<ArrowUpRight size={16} /></a></section>)}
        </div>
        <div className="mt-8 flex max-w-4xl gap-4 rounded-2xl bg-beige p-5"><MailCheck className="shrink-0 text-gold" /><p className="text-sm leading-6 text-slate-600">Os formulários são abertos com segurança no GitHub e incluem campos para nome, e-mail opcional, assunto, mensagem e link da obra. O GitHub pode solicitar uma conta para enviar a contribuição e aplica suas próprias proteções contra spam. Nenhum dado é enviado ou armazenado por este site.</p></div>
      </div>
    </>
  );
}

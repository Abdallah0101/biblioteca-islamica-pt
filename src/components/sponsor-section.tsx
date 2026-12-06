import { WamyLogo } from "@/components/wamy-logo";
import { siteConfig } from "@/lib/site";

export function SponsorSection() {
  return (
    <section className="border-b border-gold/15 bg-white" aria-label="Patrocínio institucional">
      <div className="site-container flex flex-col items-center justify-center gap-3 py-4 text-center sm:flex-row sm:justify-between sm:text-left lg:justify-end lg:gap-8 lg:py-3">
        <div className="sm:text-right">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-gold">Patrocínio institucional</p>
          <p className="mt-1 text-sm font-bold text-navy">Um projeto sob o patrocínio da</p>
          <p lang="ar" dir="rtl" className="arabic mt-1 text-base font-bold leading-relaxed text-institutional">{siteConfig.sponsorshipAr}</p>
        </div>
        <a href="https://wamybr.org/pt/about" target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-lg p-1 transition hover:-translate-y-0.5" aria-label="WAMY Brasil — site oficial"><WamyLogo className="h-[64px] w-[86px] sm:h-[80px] sm:w-[108px] lg:h-[84px] lg:w-[114px]" /></a>
      </div>
    </section>
  );
}

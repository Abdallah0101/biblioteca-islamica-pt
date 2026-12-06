import { asset } from "@/lib/site";

export function WamyLogo({ className = "h-28 w-auto", variant = "default" }: { className?: string; variant?: "default" | "white" }) {
  const src = variant === "white" ? "/wamy-brasil-white.png" : "/wamy-brasil.png";
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={asset(src)} alt="WAMY Brasil" className={`${className} object-contain`} width="330" height="245" />
  );
}

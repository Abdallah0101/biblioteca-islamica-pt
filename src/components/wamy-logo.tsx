import { asset } from "@/lib/site";

export function WamyLogo({ className = "h-28 w-auto" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={asset("/wamy-brasil.svg")} alt="WAMY Brasil" className={className} width="300" height="180" />
  );
}

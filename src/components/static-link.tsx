import type { AnchorHTMLAttributes } from "react";
import { basePath } from "@/lib/site";

interface StaticLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
}

export function Link({ href, ...props }: StaticLinkProps) {
  const resolvedHref = href.startsWith("/") ? `${basePath}${href}` : href;
  return <a href={resolvedHref} {...props} />;
}

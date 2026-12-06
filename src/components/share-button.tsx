"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title, url }); return; } catch (error) { if ((error as Error).name === "AbortError") return; }
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }
  return <button type="button" onClick={share} className="button-secondary min-h-12 w-full px-5 text-sm">{copied ? <Check size={18} /> : <Share2 size={18} />}{copied ? "Link copiado" : "Compartilhar livro"}</button>;
}

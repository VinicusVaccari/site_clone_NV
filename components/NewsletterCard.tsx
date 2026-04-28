"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { useT } from "@/lib/i18n";

export default function NewsletterCard() {
  const t = useT();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSent(true);
    setEmail("");
  }

  return (
    <div className="bg-emerald p-8 shadow-glow-green">
      <h3 className="font-display font-bold text-white text-xl leading-snug mb-2">
        {t.newsletter.title}
      </h3>
      <p className="text-white/80 text-sm mb-6">{t.newsletter.subtitle}</p>
      <form onSubmit={onSubmit} className="relative">
        <input
          type="email"
          required
          placeholder={t.newsletter.placeholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-white/10 border border-white/30 text-white placeholder:text-white/60 px-4 py-3 pr-14 text-sm focus:outline-none focus:border-accent"
        />
        <button
          type="submit"
          aria-label={t.newsletter.submitLabel}
          className="absolute right-0 top-0 h-full px-4 bg-accent hover:bg-accent-hover text-white transition-colors"
        >
          {sent ? <Check className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
        </button>
      </form>
      {sent && <p className="text-white/90 text-xs mt-3">{t.newsletter.thanks}</p>}
    </div>
  );
}

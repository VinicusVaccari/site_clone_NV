"use client";

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { useT } from "@/lib/i18n";

export default function ChatWidget() {
  const t = useT();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 left-5 z-40">
      {open && (
        <div className="mb-3 w-72 bg-primary border border-white/10 shadow-glow-green p-5 rounded-sm">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-3">
              <Avatar />
              <div>
                <p className="font-display font-semibold text-white text-sm">{t.chat.specialist}</p>
                <p className="text-mint text-xs">{t.chat.online}</p>
              </div>
            </div>
            <button
              aria-label={t.chat.closeLabel}
              onClick={() => setOpen(false)}
              className="text-white/70 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="mt-4 text-muted text-sm leading-relaxed">{t.chat.message}</p>
          <a
            href="/customer-area/speak-to-a-specialist"
            className="mt-4 inline-flex w-full items-center justify-center bg-accent hover:bg-accent-hover text-white text-sm font-medium py-2.5 transition-colors"
          >
            {t.chat.start}
          </a>
        </div>
      )}

      <button
        aria-label={open ? t.chat.closeLabel : t.chat.openLabel}
        onClick={() => setOpen((v) => !v)}
        className="relative w-14 h-14 rounded-full bg-accent hover:bg-accent-hover text-white flex items-center justify-center shadow-glow-orange transition-colors"
      >
        {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
        {!open && (
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-mint rounded-full border-2 border-primary" />
        )}
      </button>
    </div>
  );
}

function Avatar() {
  return (
    <div className="relative w-10 h-10">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-mint to-emerald" />
      <div className="absolute inset-0 rounded-full flex items-center justify-center text-white font-display font-bold text-sm">
        A
      </div>
      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-accent rounded-full border-2 border-primary" />
    </div>
  );
}

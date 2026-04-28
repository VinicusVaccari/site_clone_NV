"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useT } from "@/lib/i18n";

export default function SpeakToSpecialistPage() {
  const t = useT();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    interest: "",
    message: "",
  });

  function set<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section className="pt-36 md:pt-44 pb-28 bg-deep min-h-screen">
      <div className="container-x grid lg:grid-cols-[1fr_1.1fr] gap-14">
        <div>
          <span className="text-mint uppercase tracking-[0.2em] text-xs font-medium">
            {t.speakPage.eyebrow}
          </span>
          <h1 className="mt-4 font-display font-bold text-white text-[36px] leading-[42px] md:text-[48px] md:leading-[58px]">
            {t.speakPage.title}
          </h1>
          <p className="mt-6 text-muted text-base md:text-lg leading-relaxed">
            {t.speakPage.body}
          </p>

          <ul className="mt-10 space-y-4 text-muted">
            {t.speakPage.bullets.map((b) => (
              <Bullet key={b}>{b}</Bullet>
            ))}
          </ul>
        </div>

        <div className="bg-primary border border-white/10 p-8 md:p-10">
          {sent ? (
            <div className="flex flex-col items-center text-center py-12">
              <CheckCircle2 className="w-14 h-14 text-mint mb-5" strokeWidth={1.5} />
              <h2 className="font-display font-bold text-white text-2xl">{t.speakPage.thanksTitle}</h2>
              <p className="text-muted mt-3 max-w-sm">{t.speakPage.thanksBody}</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              <Field label={t.speakPage.fields.name} required>
                <input
                  required
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  className="input"
                  type="text"
                />
              </Field>
              <div className="grid md:grid-cols-2 gap-5">
                <Field label={t.speakPage.fields.email} required>
                  <input
                    required
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    className="input"
                    type="email"
                  />
                </Field>
                <Field label={t.speakPage.fields.phone}>
                  <input
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    className="input"
                    type="tel"
                  />
                </Field>
              </div>
              <Field label={t.speakPage.fields.company} required>
                <input
                  required
                  value={form.company}
                  onChange={(e) => set("company", e.target.value)}
                  className="input"
                  type="text"
                />
              </Field>
              <Field label={t.speakPage.fields.interest}>
                <select
                  value={form.interest}
                  onChange={(e) => set("interest", e.target.value)}
                  className="input"
                >
                  <option value="">{t.speakPage.fields.interestPlaceholder}</option>
                  {t.solutions.map((s) => (
                    <option key={s.slug}>{s.title}</option>
                  ))}
                </select>
              </Field>
              <Field label={t.speakPage.fields.message} required>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => set("message", e.target.value)}
                  className="input resize-none"
                />
              </Field>
              <button
                type="submit"
                className="w-full bg-accent hover:bg-accent-hover text-white font-display font-medium text-lg py-4 shadow-glow-orange hover:shadow-glow-orange-strong transition-all"
              >
                {t.speakPage.send}
              </button>
              <p className="text-xs text-muted">{t.speakPage.disclaimer}</p>
            </form>
          )}
        </div>
      </div>

      <style jsx>{`
        :global(.input) {
          width: 100%;
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.2);
          padding: 14px 16px;
          color: #ffffff;
          font-size: 14px;
          transition: border-color 0.2s;
        }
        :global(.input:focus) {
          outline: none;
          border-color: #ef8943;
        }
      `}</style>
    </section>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-white text-sm font-medium mb-2">
        {label}
        {required && <span className="text-accent ml-1">*</span>}
      </span>
      {children}
    </label>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
      <span>{children}</span>
    </li>
  );
}

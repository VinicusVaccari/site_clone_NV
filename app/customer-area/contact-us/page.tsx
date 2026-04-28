"use client";

import { MapPin, Phone, Mail } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import { useT } from "@/lib/i18n";

export default function ContactPage() {
  const t = useT();
  return (
    <section className="pt-36 md:pt-44 pb-28 bg-deep min-h-screen">
      <div className="container-x">
        <SectionTitle eyebrow={t.contactPage.eyebrow} title={t.contactPage.title} />
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          <Card icon={<MapPin className="w-6 h-6 text-emerald" />} title={t.contactPage.headquarters}>
            {t.contactPage.headquartersBody}
          </Card>
          <Card icon={<Phone className="w-6 h-6 text-emerald" />} title={t.contactPage.phone}>
            {t.contactPage.phoneBody}
          </Card>
          <Card icon={<Mail className="w-6 h-6 text-emerald" />} title={t.contactPage.email}>
            {t.contactPage.emailBody}
          </Card>
        </div>
      </div>
    </section>
  );
}

function Card({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-primary border border-white/10 p-8 text-center">
      <div className="w-14 h-14 rounded-full bg-white mx-auto flex items-center justify-center shadow-glow-green mb-5">
        {icon}
      </div>
      <h3 className="font-display font-bold text-white text-lg mb-2">{title}</h3>
      <p className="text-muted text-sm leading-relaxed">{children}</p>
    </div>
  );
}

import {
  Printer,
  Monitor,
  QrCode,
  Workflow,
  Terminal,
  MessagesSquare,
  ShoppingCart,
  Briefcase,
  Database,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export const solutionIcons: Record<string, LucideIcon> = {
  "print-solutions": Printer,
  "it-devices": Monitor,
  "label-solutions": QrCode,
  "process-solutions": Workflow,
  "it-solutions": Terminal,
  "customer-experience": MessagesSquare,
  "retail-experience": ShoppingCart,
  "business-consulting": Briefcase,
  "data-ai-solutions": Database,
  "cybersecurity-solutions": ShieldCheck,
};

export const solutionSlugs: string[] = [
  "print-solutions",
  "it-devices",
  "label-solutions",
  "process-solutions",
  "it-solutions",
  "customer-experience",
  "retail-experience",
  "business-consulting",
  "data-ai-solutions",
  "cybersecurity-solutions",
];

export const caseSlugs: string[] = [
  "casas-bahia",
  "engie",
  "hermes-pardini",
  "grsa",
  "leroy-merlin",
];

export const heroImages: Record<string, string> = {
  journey:
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80",
  hr: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1920&q=80",
  "casas-bahia":
    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1920&q=80",
};

export const clientLogos = [
  "Novatela",
  "Luzopar",
  "Varomax",
  "Clinfera",
  "Logtrilho",
  "Paylumo",
  "Siderya",
  "Casa Norte",
  "Transprima",
  "Creditra",
  "Volteria",
  "Vivamed",
  "Sabormix",
  "Constrax",
];

export const partners = [
  "AWS",
  "Databricks",
  "Dell Technologies",
  "Epson",
  "Honeywell",
  "HP",
  "Lenovo",
  "Microsoft",
  "Zebra",
  "Cisco",
  "Fortinet",
  "Google Cloud",
];

export type BlogMeta = {
  slug: string;
  readingMin: number;
  image: string;
};

export const blogPostsMeta: BlogMeta[] = [
  {
    slug: "ai-operations-playbook",
    readingMin: 7,
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1280&q=80",
  },
  {
    slug: "electronic-labels-retail",
    readingMin: 5,
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1280&q=80",
  },
  {
    slug: "zero-trust-basics",
    readingMin: 9,
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1280&q=80",
  },
  {
    slug: "print-fleet-tco",
    readingMin: 6,
    image:
      "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=1280&q=80",
  },
];

export const aboutImage =
  "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1600&q=80";

export const oneStopImage =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80";

// One image per benefit (order must match oneStop.benefits in i18n).
export const oneStopBenefitImages: string[] = [
  // Integrated vision
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80",
  // Constant innovation
  "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1400&q=80",
  // Customer focus
  "https://images.unsplash.com/photo-1556761175-5973dc0f32b7?auto=format&fit=crop&w=1400&q=80",
  // Proven experience
  "https://images.unsplash.com/photo-1475721028070-281ce816e8cb?auto=format&fit=crop&w=1400&q=80",
  // Measurable results
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
];

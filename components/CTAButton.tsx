import Link from "next/link";
import clsx from "clsx";

type Props = {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
};

export default function CTAButton({ children, href, variant = "primary", className }: Props) {
  const base =
    "inline-flex items-center justify-center font-display font-medium text-base md:text-lg px-7 md:px-8 py-4 transition-all duration-200";

  const variants = {
    primary:
      "bg-accent hover:bg-accent-hover text-white shadow-glow-orange hover:shadow-glow-orange-strong",
    outline:
      "bg-transparent border border-mint text-mint hover:bg-emerald hover:text-white hover:border-emerald",
    ghost:
      "bg-transparent border border-white/60 text-white hover:border-mint hover:text-mint"
  } as const;

  return (
    <Link href={href} className={clsx(base, variants[variant], className)}>
      {children}
    </Link>
  );
}

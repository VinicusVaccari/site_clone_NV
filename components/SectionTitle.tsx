import clsx from "clsx";

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  titleAccentWords?: string[];
};

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className
}: Props) {
  return (
    <div
      className={clsx(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <span className="inline-block text-mint uppercase tracking-[0.18em] text-xs md:text-sm font-medium mb-4">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display font-bold text-white text-[28px] leading-[34px] md:text-[42px] md:leading-[50px]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-muted text-base md:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

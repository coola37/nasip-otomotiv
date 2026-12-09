import type { ReactNode } from "react";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className="text-sm font-bold tracking-[0.12em] text-navy uppercase">{eyebrow}</p>
      )}
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-balance text-ink md:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-base leading-7 text-muted md:text-lg">{subtitle}</p>}
    </div>
  );
}

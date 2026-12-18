import { FadeReveal } from "./MotionProvider";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  accentWord?: string;
  description?: string;
  accentTone?: "cinema" | "code" | "neutral";
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  accentWord,
  description,
  accentTone = "neutral",
}: SectionHeaderProps) {
  const accentColor =
    accentTone === "cinema"
      ? "text-cinema"
      : accentTone === "code"
        ? "text-code"
        : "text-zinc-300";

  const dotColor =
    accentTone === "cinema"
      ? "bg-cinema"
      : accentTone === "code"
        ? "bg-code"
        : "bg-zinc-400";

  return (
    <FadeReveal className="mb-12 md:mb-16 max-w-3xl">
      <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-mono tracking-wider uppercase text-zinc-400">
        <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
        <span className="text-zinc-500">{index}</span>
        <span className="text-zinc-600">/</span>
        <span className="text-zinc-300">{eyebrow}</span>
      </div>

      <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-[1.12]">
        {title}{" "}
        {accentWord ? (
          <span className={`font-serif italic font-normal ${accentColor}`}>
            {accentWord}
          </span>
        ) : null}
      </h2>

      {description ? (
        <p className="mt-4 text-base sm:text-lg text-zinc-400 leading-relaxed">
          {description}
        </p>
      ) : null}
    </FadeReveal>
  );
}

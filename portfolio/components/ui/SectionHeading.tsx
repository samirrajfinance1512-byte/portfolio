type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <span className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-text-primary text-balance">
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-text-secondary text-base sm:text-lg leading-relaxed max-w-2xl ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

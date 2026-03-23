import ScrollReveal from "./ScrollReveal";

function SectionHeading({ eyebrow, title, description, align = "left" }) {
  const alignmentClass = align === "center" ? "mx-auto text-center" : "";

  return (
    <ScrollReveal className={`max-w-3xl ${alignmentClass}`}>
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-muted sm:text-lg">{description}</p>
    </ScrollReveal>
  );
}

export default SectionHeading;


import { aboutContent } from "../data/portfolio";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

function About() {
  return (
    <section id="about" className="section-shell">
      <div className="container-shell grid gap-12 lg:grid-cols-[1fr_0.92fr]">
        <div>
          <SectionHeading
            eyebrow="About"
            title="Frontend development grounded in clarity, performance, and curiosity."
            description="I care about building interfaces that are visually refined, easy to use, and reliable in production."
          />
        </div>

        <div className="grid gap-5">
          <ScrollReveal className="glass-panel p-7">
            <p className="text-base leading-8 text-muted">{aboutContent.intro}</p>
          </ScrollReveal>

          <ScrollReveal className="glass-panel p-7" delay={0.08}>
            <p className="text-base leading-8 text-muted">{aboutContent.passion}</p>
          </ScrollReveal>

          <ScrollReveal className="glass-panel p-7" delay={0.14}>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">
              Core stack
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {aboutContent.overview.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/40 bg-white/70 px-4 py-2 text-sm font-medium text-foreground shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-surface/80"
                >
                  {item}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default About;


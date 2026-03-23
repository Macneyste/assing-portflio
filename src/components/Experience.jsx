import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";
import { experienceItems } from "../data/portfolio";

function Experience() {
  return (
    <section id="experience" className="section-shell">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Experience"
          title="A short timeline of learning, shipping, and growing as a developer."
          description="This timeline keeps the story clear and easy to scan on both mobile and desktop."
        />

        <div className="relative mt-14 pl-4 sm:pl-6">
          <div className="absolute left-4 top-2 h-[calc(100%-1rem)] w-px bg-border sm:left-5" />

          <div className="space-y-8">
            {experienceItems.map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.08} className="relative pl-10 sm:pl-14">
                <span className="absolute left-0 top-6 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-soft text-sm font-semibold text-white shadow-premium sm:h-10 sm:w-10">
                  {index + 1}
                </span>

                <article className="glass-panel p-7">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm font-medium uppercase tracking-[0.2em] text-accent">
                        {item.company}
                      </p>
                    </div>
                    <span className="inline-flex w-fit rounded-full bg-surface-soft px-4 py-2 text-sm font-medium text-muted">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-5 text-base leading-8 text-muted">{item.description}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;


import { motion } from "framer-motion";
import { skillCategories } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";

function Skills() {
  return (
    <section id="skills" className="section-shell">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Skills"
          title="A focused toolkit for polished user interfaces and modern product work."
          description="These are the technologies and strengths I rely on most when shipping projects from concept to deployment."
          align="center"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category, categoryIndex) => {
            const CategoryIcon = category.icon;

            return (
              <ScrollReveal key={category.title} delay={categoryIndex * 0.08}>
                <div className="glass-panel h-full p-7">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-soft text-xl text-white shadow-premium">
                      <CategoryIcon />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-foreground">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted">{category.description}</p>
                    </div>
                  </div>

                  <div className="mt-8 space-y-5">
                    {category.skills.map((skill) => {
                      const SkillIcon = skill.icon;

                      return (
                        <div key={skill.name}>
                          <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-surface-soft text-accent">
                                <SkillIcon />
                              </span>
                              <span className="font-medium text-foreground">{skill.name}</span>
                            </div>
                            <span className="text-sm font-medium text-muted">{skill.level}%</span>
                          </div>

                          <div className="mt-3 h-2.5 rounded-full bg-surface-soft">
                            <motion.div
                              className="h-full rounded-full bg-gradient-to-r from-accent to-accent-soft"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.8, ease: "easeOut" }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;

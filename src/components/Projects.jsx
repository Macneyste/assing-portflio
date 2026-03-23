import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { projects } from "../data/portfolio";
import { cardHover } from "../lib/motion";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

function Projects() {
  return (
    <section id="projects" className="section-shell">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Projects"
          title="A few projects that showcase clean interfaces and thoughtful frontend decisions."
          description="Each project card uses demo links and placeholder visuals for now, but the structure is production-ready and easy to replace with your real work."
          align="center"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ScrollReveal key={project.title} delay={index * 0.08}>
              <motion.article
                className="glass-panel h-full overflow-hidden p-3"
                initial="rest"
                whileHover="hover"
                variants={cardHover}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
              >
                <div className="group overflow-hidden rounded-[1.6rem]">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    decoding="async"
                    className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="px-4 pb-4 pt-6">
                  <h3 className="font-display text-2xl font-semibold text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-muted">{project.description}</p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/40 bg-white/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent shadow-soft dark:border-white/10 dark:bg-surface/80"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-soft px-4 py-2.5 text-sm font-semibold text-white shadow-premium transition hover:scale-105"
                    >
                      Live Demo
                      <FiExternalLink />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition hover:scale-105 hover:border-accent/30 hover:text-accent"
                    >
                      GitHub
                      <FiGithub />
                    </a>
                  </div>
                </div>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;


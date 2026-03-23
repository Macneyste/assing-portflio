import { motion } from "framer-motion";
import { FiArrowRight, FiMail, FiMapPin } from "react-icons/fi";
import { heroContent } from "../data/portfolio";
import ScrollReveal from "./ScrollReveal";

function Hero() {
  return (
    <section id="home" className="section-shell relative overflow-hidden pt-28 md:pt-36">
      <div className="container-shell grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/70 px-4 py-2 text-sm font-medium text-accent shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-surface/80">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              {heroContent.title}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <h1 className="mt-8 font-display text-5xl font-semibold tracking-tight text-foreground sm:text-6xl xl:text-7xl">
              Hi, I&apos;m <span className="bg-gradient-to-r from-accent to-accent-soft bg-clip-text text-transparent">{heroContent.name}</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.14}>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
              {heroContent.description}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.18}>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-muted">
              <div className="inline-flex items-center gap-2 rounded-full bg-surface-soft px-4 py-2">
                <FiMapPin className="text-accent" />
                {heroContent.location}
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-surface-soft px-4 py-2">
                <FiMail className="text-accent" />
                {heroContent.availability}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.24}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href="#projects" className="primary-button">
                View Projects
                <FiArrowRight className="text-base" />
              </a>
              <a href="#contact" className="secondary-button">
                Contact Me
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="mt-10 flex flex-wrap gap-3">
              {heroContent.highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/40 bg-white/70 px-4 py-2 text-sm font-medium text-foreground shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-surface/70"
                >
                  {item}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>

        <div className="relative">
          <motion.div
            className="absolute inset-x-10 top-8 -z-10 h-72 rounded-full bg-accent/20 blur-3xl dark:bg-accent-soft/20"
            animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.8, 0.55] }}
            transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />

          <ScrollReveal className="glass-panel p-8">
            <div className="flex flex-col items-center text-center">
              <motion.div
                className="rounded-full bg-gradient-to-br from-accent to-accent-soft p-[4px] shadow-premium"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.25 }}
              >
                <div className="rounded-full bg-surface p-2 dark:bg-surface">
                  <img
                    src={heroContent.profileImage}
                    alt={`${heroContent.name} profile`}
                    onError={(event) => {
                      if (event.currentTarget.src !== heroContent.profileFallbackImage) {
                        event.currentTarget.src = heroContent.profileFallbackImage;
                      }
                    }}
                    className="h-36 w-36 rounded-full object-cover md:h-44 md:w-44"
                  />
                </div>
              </motion.div>

              <h2 className="mt-6 font-display text-2xl font-semibold text-foreground">
                Frontend craft with modern polish
              </h2>
              <p className="mt-3 max-w-md text-sm leading-7 text-muted">
                I design and build premium web interfaces that feel smooth, responsive,
                and intentional across every screen size.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {heroContent.stats.map((item, index) => (
                <motion.div
                  key={item.label}
                  className="rounded-2xl border border-white/40 bg-white/60 p-4 text-left shadow-soft dark:border-white/10 dark:bg-surface-soft/60"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.1 * index }}
                >
                  <p className="font-display text-2xl font-semibold text-foreground">{item.value}</p>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default Hero;

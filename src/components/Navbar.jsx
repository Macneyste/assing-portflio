import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { heroContent, navLinks } from "../data/portfolio";
import ThemeToggle from "./ThemeToggle";

function Navbar({ activeSection }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <motion.nav
        className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/40 bg-white/70 px-4 py-3 shadow-soft backdrop-blur-xl transition-colors dark:border-white/10 dark:bg-surface/75"
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <a href="#home" className="font-display text-lg font-semibold tracking-tight text-foreground">
          {heroContent.name}
        </a>

        <div className="hidden items-center gap-2 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeSection === link.id
                  ? "bg-accent/12 text-accent"
                  : "text-muted hover:bg-surface-soft hover:text-foreground"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Toggle navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/70 text-foreground shadow-soft backdrop-blur-xl transition hover:scale-[1.02] lg:hidden dark:border-white/10 dark:bg-surface/80"
            onClick={() => setIsMobileMenuOpen((currentState) => !currentState)}
          >
            {isMobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen ? (
          <motion.div
            className="mx-auto mt-4 max-w-7xl overflow-hidden rounded-3xl border border-white/30 bg-white/80 p-4 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-surface/85 lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={handleNavClick}
                  className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
                    activeSection === link.id
                      ? "bg-accent/12 text-accent"
                      : "text-muted hover:bg-surface-soft hover:text-foreground"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;

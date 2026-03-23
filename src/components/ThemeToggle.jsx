import { motion } from "framer-motion";
import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "../context/ThemeContext";

function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="group relative inline-flex h-11 w-20 items-center rounded-full border border-white/20 bg-white/70 px-1.5 shadow-soft backdrop-blur-xl transition hover:scale-[1.02] dark:border-white/10 dark:bg-surface/80"
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 420, damping: 26 }}
        className={`absolute h-8 w-8 rounded-full bg-gradient-to-r shadow-premium ${
          isDark ? "translate-x-9 from-accent-soft to-accent" : "translate-x-0 from-accent to-accent-soft"
        }`}
      />
      <span className="relative z-10 flex w-full items-center justify-between px-1 text-base">
        <FiSun className={`transition ${isDark ? "text-muted" : "text-white"}`} />
        <FiMoon className={`transition ${isDark ? "text-white" : "text-muted"}`} />
      </span>
    </button>
  );
}

export default ThemeToggle;

